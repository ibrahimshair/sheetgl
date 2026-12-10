// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useGridGeometry } from '../../src/datagrid/hooks/useGridGeometry';
import { ColumnDef } from '../../src/datagrid/types/grid';

describe('useGridGeometry Hook', () => {
  const userColumns: ColumnDef[] = [
    { id: 'id', title: 'ID', type: 'number', width: 80 },
    { id: 'name', title: 'Name', type: 'text', width: 200 },
    { id: 'email', title: 'Email', type: 'text', width: 220 },
  ];

  beforeEach(() => {
    window.localStorage.clear();
  });

  it('should initialize columns, calculate total width and height', () => {
    const { result } = renderHook(() =>
      useGridGeometry({
        userColumns,
        rowHeight: 34,
        headerHeight: 38,
        rowCount: 10,
      })
    );

    expect(result.current.columns.length).toBe(3);
    expect(result.current.effectiveColumns.length).toBe(3);
    expect(result.current.getColumnWidth('name')).toBe(200);
    expect(result.current.getTotalWidth()).toBeGreaterThanOrEqual(500);
    expect(result.current.getTotalHeight(10)).toBeGreaterThanOrEqual(340);
  });

  it('should resize columns programmatically via setColumnWidth and trigger render', () => {
    const onRequestRender = vi.fn();
    const { result } = renderHook(() =>
      useGridGeometry({
        userColumns,
        onRequestRender,
      })
    );

    act(() => {
      result.current.setColumnWidth('name', 280);
    });

    expect(result.current.getColumnWidth('name')).toBe(280);
    expect(onRequestRender).toHaveBeenCalled();
  });

  it('should hide, show, and toggle column visibility', () => {
    const onColumnVisibilityChange = vi.fn();
    const { result } = renderHook(() =>
      useGridGeometry({
        userColumns,
        onColumnVisibilityChange,
      })
    );

    act(() => {
      result.current.hideColumn('email');
    });
    expect(result.current.hiddenColumns.has('email')).toBe(true);
    expect(result.current.effectiveColumns.some((c) => c.id === 'email')).toBe(false);
    expect(onColumnVisibilityChange).toHaveBeenCalledWith('email', false, ['email']);

    act(() => {
      result.current.showColumn('email');
    });
    expect(result.current.hiddenColumns.has('email')).toBe(false);
    expect(result.current.effectiveColumns.some((c) => c.id === 'email')).toBe(true);

    act(() => {
      result.current.toggleColumnVisibility('id');
    });
    expect(result.current.hiddenColumns.has('id')).toBe(true);
  });

  it('should reorder columns and reset order back to original', () => {
    const onColumnOrderChange = vi.fn();
    const { result } = renderHook(() =>
      useGridGeometry({
        userColumns,
        onColumnOrderChange,
      })
    );

    act(() => {
      result.current.reorderColumn('email', 'id', false);
    });

    expect(result.current.effectiveColumns.map((c) => c.id)).toEqual([
      'email',
      'id',
      'name',
    ]);
    expect(onColumnOrderChange).toHaveBeenCalled();

    act(() => {
      result.current.resetColumnOrder();
    });

    expect(result.current.effectiveColumns.map((c) => c.id)).toEqual([
      'id',
      'name',
      'email',
    ]);
  });
});
