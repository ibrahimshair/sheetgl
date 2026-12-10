// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { DynamicCellEditor } from '../../src/datagrid/overlays/DynamicCellEditor';
import { appleLight } from '../../src/datagrid/theme/presets/appleLight';
import { enUS } from '../../src/datagrid/i18n/locales/enUS';
import { trTR } from '../../src/datagrid/i18n/locales/trTR';
import { ActiveOverlayState } from '../../src/datagrid/types/grid';

const CustomMockEditor: React.FC<any> = ({ value, onCommit, onCancel }) => (
  <div data-testid="custom-editor">
    <span data-testid="editor-val">{value}</span>
    <button type="button" onClick={() => onCommit('Updated', 'down')}>
      Commit
    </button>
    <button type="button" onClick={onCancel}>
      Cancel
    </button>
  </div>
);

describe('DynamicCellEditor Overlay Component', () => {
  const baseOverlay: ActiveOverlayState = {
    row: 2,
    col: 1,
    x: 40,
    y: 80,
    width: 140,
    height: 34,
    initialValue: 'Initial',
    column: {
      id: 'customCol',
      title: 'Custom',
      type: 'text',
      width: 140,
      editor: CustomMockEditor,
    },
  };

  it('should render nothing when overlay is null or undefined', () => {
    const { container } = render(
      <DynamicCellEditor
        overlay={null}
        theme={appleLight}
        locale={enUS}
        onCommit={vi.fn()}
        onCancel={vi.fn()}
      />
    );

    expect(container.firstChild).toBeNull();
  });

  it('should resolve explicit custom column editor and wire onCommit / onCancel', () => {
    const onCommit = vi.fn();
    const onCancel = vi.fn();

    render(
      <DynamicCellEditor
        overlay={baseOverlay}
        rowData={{ id: 1, customCol: 'Initial' }}
        theme={appleLight}
        locale={enUS}
        onCommit={onCommit}
        onCancel={onCancel}
      />
    );

    expect(screen.getByTestId('custom-editor')).toBeDefined();
    expect(screen.getByTestId('editor-val').textContent).toBe('Initial');

    fireEvent.click(screen.getByRole('button', { name: 'Commit' }));
    expect(onCommit).toHaveBeenCalledWith('Updated', 'down');

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('should render validationError tooltip badge and isValidating indicator', () => {
    const { rerender } = render(
      <DynamicCellEditor
        overlay={baseOverlay}
        theme={appleLight}
        locale={enUS}
        validationError="Value must be positive"
        onCommit={vi.fn()}
        onCancel={vi.fn()}
      />
    );

    expect(screen.getByText(/Value must be positive/)).toBeDefined();

    rerender(
      <DynamicCellEditor
        overlay={baseOverlay}
        theme={appleLight}
        locale={trTR}
        isValidating={true}
        onCommit={vi.fn()}
        onCancel={vi.fn()}
      />
    );

    expect(screen.getByText(/Doğrulanıyor/i)).toBeDefined();
  });
});
