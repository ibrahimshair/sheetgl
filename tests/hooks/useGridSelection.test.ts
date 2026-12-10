// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useGridSelection } from '../../src/datagrid/hooks/useGridSelection';

describe('useGridSelection Hook', () => {
  it('should initialize with active cell at (0, 0) and increment selectionVersion on selectCell', () => {
    const onRequestRender = vi.fn();
    const onSelectionChanged = vi.fn();

    const { result } = renderHook(() =>
      useGridSelection({ onRequestRender, onSelectionChanged })
    );

    expect(result.current.selectedCellUI).toEqual({ row: 0, col: 0 });
    expect(result.current.selectionVersion).toBe(0);

    act(() => {
      result.current.selectCell(4, 2);
    });

    expect(result.current.selectedCellUI).toEqual({ row: 4, col: 2 });
    expect(result.current.getActiveCell()).toEqual({ row: 4, col: 2 });
    expect(result.current.selectionVersion).toBe(1);
    expect(onRequestRender).toHaveBeenCalledTimes(1);
    expect(onSelectionChanged).toHaveBeenCalledTimes(1);
  });

  it('should select normalized range via selectRange and setRangeEnd', () => {
    const { result } = renderHook(() => useGridSelection());

    act(() => {
      result.current.selectRange(3, 4, 1, 2);
    });

    expect(result.current.getSelectedRange()).toEqual({
      minRow: 1,
      minCol: 2,
      maxRow: 3,
      maxCol: 4,
    });

    act(() => {
      result.current.setRangeEnd(5, 6);
    });

    expect(result.current.getSelectedRange()).toEqual({
      minRow: 3,
      minCol: 4,
      maxRow: 5,
      maxCol: 6,
    });
  });

  it('should select all cells and full rows accurately', () => {
    const { result } = renderHook(() => useGridSelection());

    act(() => {
      result.current.selectAll(10, 5);
    });

    expect(result.current.getSelectedRange()).toEqual({
      minRow: 0,
      minCol: 0,
      maxRow: 9,
      maxCol: 4,
    });

    act(() => {
      result.current.selectFullRow(3, 5);
    });

    expect(result.current.getSelectedRange()).toEqual({
      minRow: 3,
      minCol: 0,
      maxRow: 3,
      maxCol: 4,
    });
    expect(result.current.isDraggingRowNumbers).toBe(true);

    act(() => {
      result.current.stopDragging();
    });
    expect(result.current.isDraggingRowNumbers).toBe(false);
  });

  it('should move selection with boundary clamping and range extension', () => {
    const onEnsureCellVisible = vi.fn();
    const { result } = renderHook(() =>
      useGridSelection({ onEnsureCellVisible })
    );

    act(() => {
      result.current.selectCell(1, 1);
    });

    // Move down and right within 5x5 grid
    act(() => {
      result.current.moveSelection(2, 1, false, 5, 5);
    });
    expect(result.current.getActiveCell()).toEqual({ row: 3, col: 2 });
    expect(onEnsureCellVisible).toHaveBeenCalledWith(3, 2);

    // Clamp at grid boundaries
    act(() => {
      result.current.moveSelection(10, 10, false, 5, 5);
    });
    expect(result.current.getActiveCell()).toEqual({ row: 4, col: 4 });

    // Extend range upward with Shift (isRangeSelect = true)
    act(() => {
      result.current.moveSelection(-2, -1, true, 5, 5);
    });
    expect(result.current.getSelectedRange()).toEqual({
      minRow: 2,
      minCol: 3,
      maxRow: 4,
      maxCol: 4,
    });
  });
});
