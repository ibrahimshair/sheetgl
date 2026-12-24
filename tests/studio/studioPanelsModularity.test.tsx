// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react';
import {
  CustomColumnBuilder,
  generateCustomColumnSampleValue,
} from '../../src/studio/CustomColumnBuilder';
import { slugifyColumnId } from '../../src/studio/customColumn/customColumnHelpers';
import { DiagnosticsPanel } from '../../src/studio/DiagnosticsPanel';
import customBuilderRaw from '../../src/studio/CustomColumnBuilder.tsx?raw';
import diagnosticsRaw from '../../src/studio/DiagnosticsPanel.tsx?raw';

const customColumnModules = import.meta.glob('../../src/studio/customColumn/*.{ts,tsx}', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const diagnosticsModules = import.meta.glob('../../src/studio/diagnostics/*.{ts,tsx}', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const MAX_MODULAR_LINES = 300;

describe('Studio Panels Modularity, Helpers & Interactions', () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  describe('customColumnHelpers', () => {
    it('slugifies Turkish characters and avoids duplicate IDs', () => {
      expect(slugifyColumnId('Özel Risk Şubesi', [])).toBe('ozel_risk_subesi');
      expect(slugifyColumnId('Risk', ['risk', 'risk_2'])).toBe('risk_3');
      expect(slugifyColumnId('!!!', [])).toBe('custom_col');
    });

    it('generates valid sample values for multiple column types', () => {
      expect(generateCustomColumnSampleValue({ id: 'a', title: 'A', type: 'number', width: 80 }, 3)).toBe(51);
      expect(generateCustomColumnSampleValue({ id: 'b', title: 'B', type: 'boolean', width: 80 }, 2)).toBe(true);
      expect(generateCustomColumnSampleValue({ id: 'c', title: 'C', type: 'rating', width: 80 }, 4)).toBe(5);
      expect(generateCustomColumnSampleValue({ id: 'd', title: 'D', type: 'action', width: 80 }, 1)).toBeUndefined();
    });
  });

  describe('CustomColumnBuilder', () => {
    it('adds a new custom column on form submit and removes an existing one', () => {
      const onAdd = vi.fn();
      const onRemove = vi.fn();

      render(
        <CustomColumnBuilder
          isDark={true}
          isTR={false}
          existingColumnIds={['id', 'company']}
          customColumns={[
            {
              autoFill: 'sample',
              columnDef: { id: 'priority', title: 'Priority', type: 'select', width: 120 },
            },
          ]}
          onAddCustomColumn={onAdd}
          onRemoveCustomColumn={onRemove}
        />
      );

      fireEvent.click(screen.getByRole('button', { name: /\+ Add Custom Column to Grid/ }));
      expect(onAdd).toHaveBeenCalledTimes(1);
      expect(onAdd.mock.calls[0][0].columnDef.id).toBe('risk_level');

      fireEvent.click(screen.getByRole('button', { name: 'Remove' }));
      expect(onRemove).toHaveBeenCalledWith('priority');
    });
  });

  describe('DiagnosticsPanel', () => {
    it('renders telemetry, handles clipboard rejection safely, and triggers stress test & clear logs', () => {
      vi.useFakeTimers();
      const writeText = vi.fn().mockRejectedValue(new Error('Clipboard unavailable'));
      Object.assign(navigator, { clipboard: { writeText } });

      const onClearLogs = vi.fn();
      const onRunStressTest = vi.fn();

      render(
        <DiagnosticsPanel
          isDark={false}
          isTR={false}
          activeRowCount={1000}
          activeColumnCount={10}
          selectedRowCount={3}
          datasetFillMode="populated"
          eventLogs={[
            {
              id: 'log-1',
              timestamp: '12:00:00',
              eventName: 'onSaved',
              summary: 'Batch committed',
              status: 'success',
              payload: { ok: true },
            },
          ]}
          lastSavePayload={{ summary: { totalOperations: 2 } }}
          onClearLogs={onClearLogs}
          onRunStressTest={onRunStressTest}
        />
      );

      fireEvent.click(screen.getByRole('button', { name: 'Copy JSON' }));
      expect(writeText).toHaveBeenCalledTimes(1);
      expect(screen.getByRole('button', { name: '✓ Copied' })).toBeDefined();

      act(() => {
        vi.advanceTimersByTime(1700);
      });
      expect(screen.getByRole('button', { name: 'Copy JSON' })).toBeDefined();

      fireEvent.click(screen.getByRole('button', { name: 'Run 100K Test' }));
      expect(onRunStressTest).toHaveBeenCalledWith(100000);

      fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
      expect(onClearLogs).toHaveBeenCalledTimes(1);
    });
  });

  describe('Modularity Guard (<= 300 lines per file)', () => {
    it('keeps CustomColumnBuilder, DiagnosticsPanel, and all sub-modules strictly <= 300 lines', () => {
      const files: Array<[string, string]> = [
        ['src/studio/CustomColumnBuilder.tsx', customBuilderRaw],
        ['src/studio/DiagnosticsPanel.tsx', diagnosticsRaw],
        ...Object.entries(customColumnModules),
        ...Object.entries(diagnosticsModules),
      ];

      expect(files.length).toBeGreaterThanOrEqual(6);

      for (const [filePath, source] of files) {
        const lineCount = source.split(/\r?\n/).length;
        expect(
          lineCount,
          `${filePath} exceeded ${MAX_MODULAR_LINES} lines (${lineCount})`
        ).toBeLessThanOrEqual(MAX_MODULAR_LINES);
      }
    });
  });
});
