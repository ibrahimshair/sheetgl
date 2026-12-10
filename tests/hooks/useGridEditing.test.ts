// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useGridEditing } from '../../src/datagrid/hooks/useGridEditing';
import { ColumnDef } from '../../src/datagrid/types/grid';

describe('useGridEditing Hook', () => {
  const sampleCol: ColumnDef = {
    id: 'name',
    title: 'Name',
    type: 'text',
    width: 150,
  };

  it('should initialize in non-editing state with no validation errors', () => {
    const { result } = renderHook(() => useGridEditing());

    expect(result.current.isEditing).toBe(false);
    expect(result.current.editingCell).toBeNull();
    expect(result.current.validationError).toBeNull();
    expect(result.current.isValidating).toBe(false);
  });

  it('should start editing a cell with coordinates, initialValue, and initialChar', () => {
    const onRequestRender = vi.fn();
    const { result } = renderHook(() => useGridEditing({ onRequestRender }));

    act(() => {
      result.current.startEditingCell(
        2,
        5,
        'Hello',
        { initialChar: 'H', rect: { x: 100, y: 200, width: 150, height: 34 }, column: sampleCol }
      );
    });

    expect(result.current.isEditing).toBe(true);
    expect(result.current.editingCell).toMatchObject({
      col: 2,
      row: 5,
      x: 100,
      y: 200,
      width: 150,
      height: 34,
      initialValue: 'Hello',
      initialChar: 'H',
      column: sampleCol,
    });
    expect(onRequestRender).toHaveBeenCalled();
  });

  it('should prevent editing when onBeforeStartEditing returns false', () => {
    const onBeforeStartEditing = vi.fn(() => false);
    const { result } = renderHook(() =>
      useGridEditing({ onBeforeStartEditing })
    );

    act(() => {
      result.current.startEditingCell(1, 1, 'Locked');
    });

    expect(onBeforeStartEditing).toHaveBeenCalledWith(1, 1, 'Locked');
    expect(result.current.isEditing).toBe(false);
    expect(result.current.editingCell).toBeNull();
  });

  it('should commit edited value with move direction and exit edit mode', () => {
    const onCommit = vi.fn();
    const { result } = renderHook(() => useGridEditing({ onCommit }));

    act(() => {
      result.current.startEditingCell(1, 3, 'Old', undefined, undefined, sampleCol);
    });

    act(() => {
      result.current.commitEditing('New Value', 'down');
    });

    expect(onCommit).toHaveBeenCalledWith('New Value', 3, 1, 'down', sampleCol);
    expect(result.current.isEditing).toBe(false);
    expect(result.current.editingCell).toBeNull();
  });

  it('should cancel editing, invoke onCancel, and clear validation state', () => {
    const onCancel = vi.fn();
    const { result } = renderHook(() => useGridEditing({ onCancel }));

    act(() => {
      result.current.startEditingCell(0, 4, 'Draft');
      result.current.setValidationError('Required field');
    });

    expect(result.current.validationError).toBe('Required field');

    act(() => {
      result.current.cancelEditing();
    });

    expect(onCancel).toHaveBeenCalledWith(4, 0);
    expect(result.current.isEditing).toBe(false);
    expect(result.current.validationError).toBeNull();
  });
});
