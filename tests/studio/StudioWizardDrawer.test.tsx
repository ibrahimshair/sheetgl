// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { StudioWizardDrawer } from '../../src/studio/StudioWizardDrawer';
import { DEFAULT_STUDIO_WIZARD_STATE, StudioWizardState } from '../../src/studio/types';
import { applyToolbarProfileState } from '../../src/studio/wizard/wizardTheme';
import drawerRaw from '../../src/studio/StudioWizardDrawer.tsx?raw';

vi.mock('../../src/studio/DiagnosticsPanel', () => ({
  DiagnosticsPanel: ({ activeRowCount }: { activeRowCount: number }) => (
    <div data-testid="diagnostics-panel">Rows: {activeRowCount}</div>
  ),
}));

vi.mock('../../src/studio/CustomColumnBuilder', () => ({
  CustomColumnBuilder: () => <div data-testid="custom-column-builder" />,
}));

const wizardModules = import.meta.glob('../../src/studio/wizard/*.{ts,tsx}', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const MAX_MODULAR_LINES = 300;

describe('StudioWizardDrawer Modular Architecture & Interactions', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  const sampleColumns = [
    { id: 'id', title: 'ID', type: 'number' as const, width: 65 },
    { id: 'company', title: 'Company', type: 'text' as const, width: 200 },
    { id: 'balance', title: 'Balance', type: 'currency' as const, width: 140 },
  ];

  const renderDrawer = (overrides?: Partial<React.ComponentProps<typeof StudioWizardDrawer>>) => {
    let currentState: StudioWizardState = {
      ...DEFAULT_STUDIO_WIZARD_STATE,
      enabledColumnIds: ['id', 'company', 'balance'],
    };
    const onChange = vi.fn((updater: (prev: StudioWizardState) => StudioWizardState) => {
      currentState = updater(currentState);
    });
    const onTabChange = vi.fn();
    const onClose = vi.fn();

    const utils = render(
      <StudioWizardDrawer
        open={true}
        activeTab="data"
        onTabChange={onTabChange}
        onClose={onClose}
        isDark={true}
        isTR={false}
        state={currentState}
        onChange={onChange}
        allColumns={sampleColumns}
        customColumns={[]}
        onAddCustomColumn={vi.fn()}
        onRemoveCustomColumn={vi.fn()}
        selectedRowCount={0}
        eventLogs={[]}
        onClearLogs={vi.fn()}
        {...overrides}
      />
    );

    return { ...utils, getState: () => currentState, onChange, onTabChange, onClose };
  };

  it('returns null when open is false', () => {
    const { container } = renderDrawer({ open: false });
    expect(container.firstChild).toBeNull();
  });

  it('renders Data & Select tab, updates fill mode/row count, and triggers accessible close/tab callbacks', () => {
    const { onTabChange, onClose, getState } = renderDrawer({ activeTab: 'data', isTR: false });

    expect(screen.getByText('Studio Wizard & Diagnostics')).toBeDefined();
    fireEvent.click(screen.getByText(/Completely Empty Table/));
    expect(getState().datasetFillMode).toBe('empty');
    expect(getState().rowCount).toBe(0);

    fireEvent.click(screen.getByText('🧰 Toolbar'));
    expect(onTabChange).toHaveBeenCalledWith('toolbar');

    fireEvent.click(screen.getByLabelText('Close Studio Wizard'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('renders Columns, Toolbar, and Diagnostics tabs in Turkish (isTR=true)', () => {
    const { rerender, onChange, onTabChange, onClose } = renderDrawer({
      activeTab: 'columns',
      isTR: true,
    });
    expect(screen.getByText(/Sütun Grupları & Tema Uyumlu Renkler/)).toBeDefined();
    expect(screen.getByTestId('custom-column-builder')).toBeDefined();

    rerender(
      <StudioWizardDrawer
        open={true}
        activeTab="toolbar"
        onTabChange={onTabChange}
        onClose={onClose}
        isDark={false}
        isTR={true}
        state={DEFAULT_STUDIO_WIZARD_STATE}
        onChange={onChange}
        allColumns={sampleColumns}
        customColumns={[]}
        onAddCustomColumn={vi.fn()}
        onRemoveCustomColumn={vi.fn()}
        selectedRowCount={2}
        eventLogs={[]}
        onClearLogs={vi.fn()}
      />
    );
    expect(screen.getByText('Hızlı Toolbar Profilleri')).toBeDefined();

    rerender(
      <StudioWizardDrawer
        open={true}
        activeTab="diagnostics"
        onTabChange={onTabChange}
        onClose={onClose}
        isDark={false}
        isTR={true}
        state={DEFAULT_STUDIO_WIZARD_STATE}
        onChange={onChange}
        allColumns={sampleColumns}
        customColumns={[]}
        onAddCustomColumn={vi.fn()}
        onRemoveCustomColumn={vi.fn()}
        selectedRowCount={2}
        eventLogs={[]}
        onClearLogs={vi.fn()}
      />
    );
    expect(screen.getByTestId('diagnostics-panel')).toBeDefined();
  });

  it('applies full, minimal, and readonly toolbar profiles accurately', () => {
    const minimal = applyToolbarProfileState(DEFAULT_STUDIO_WIZARD_STATE, 'minimal');
    expect(minimal.toolbarConfig.buttonDisplayMode).toBe('icon');
    expect(minimal.showFormulaBar).toBe(false);

    const readonly = applyToolbarProfileState(DEFAULT_STUDIO_WIZARD_STATE, 'readonly');
    expect(readonly.toolbarConfig.showAddRow).toBe(false);
    expect(readonly.toolbarConfig.showExportCsv).toBe(true);

    const full = applyToolbarProfileState(readonly, 'full');
    expect(full.showFormulaBar).toBe(true);
    expect(full.toolbarConfig.showAddRow).toBe(true);
  });

  it('keeps StudioWizardDrawer.tsx and all src/studio/wizard modules strictly <= 300 lines', () => {
    const drawerLines = drawerRaw.split(/\r?\n/).length;
    expect(
      drawerLines,
      `src/studio/StudioWizardDrawer.tsx exceeded ${MAX_MODULAR_LINES} lines (${drawerLines})`
    ).toBeLessThanOrEqual(MAX_MODULAR_LINES);

    const entries = Object.entries(wizardModules);
    expect(entries.length).toBeGreaterThanOrEqual(5);

    for (const [filePath, source] of entries) {
      const lineCount = source.split(/\r?\n/).length;
      expect(
        lineCount,
        `${filePath} exceeded ${MAX_MODULAR_LINES} lines (${lineCount})`
      ).toBeLessThanOrEqual(MAX_MODULAR_LINES);
    }
  });
});
