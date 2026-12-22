// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { generateDemoData } from '../../src/app/data/demoDataGenerator';
import {
  buildBatchCommitPayload,
  buildStudioColumnGroups,
} from '../../src/app/columns/studioColumnGroups';
import { DEFAULT_STUDIO_WIZARD_STATE } from '../../src/studio/types';
import { StudioTopBar } from '../../src/app/components/StudioTopBar';
import { RecordInspectorModal } from '../../src/app/components/RecordInspectorModal';
import appRaw from '../../src/App.tsx?raw';

const appModules = import.meta.glob('../../src/app/**/*.{ts,tsx}', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const MAX_MODULAR_LINES = 300;

describe('App Modular Architecture & Studio Helpers', () => {
  describe('generateDemoData', () => {
    it('generates populated, sparse, and empty datasets accurately', () => {
      expect(generateDemoData(0, 'populated')).toEqual([]);
      expect(generateDemoData(50, 'empty')).toEqual([]);

      const populated = generateDemoData(12, 'populated');
      expect(populated).toHaveLength(12);
      expect(populated[0].id).toBe(1);
      expect(populated[0].code).toBe('ACC-100001');
      expect(populated[0].netBalance).toBeDefined();

      const sparse = generateDemoData(12, 'sparse');
      expect(sparse).toHaveLength(12);
      expect(sparse.some((r) => r.city === null)).toBe(true);
    });
  });

  describe('buildStudioColumnGroups & buildBatchCommitPayload', () => {
    it('builds localized TR/EN column groups when enabled and empty list when disabled', () => {
      const disabled = buildStudioColumnGroups(
        { ...DEFAULT_STUDIO_WIZARD_STATE, enableColumnGroups: false },
        'en'
      );
      expect(disabled).toEqual([]);

      const enGroups = buildStudioColumnGroups(
        { ...DEFAULT_STUDIO_WIZARD_STATE, enableColumnGroups: true },
        'en'
      );
      const trGroups = buildStudioColumnGroups(
        { ...DEFAULT_STUDIO_WIZARD_STATE, enableColumnGroups: true },
        'tr'
      );
      expect(enGroups).toHaveLength(6);
      expect(enGroups[0].title).toBe('ACCOUNT IDENTITY');
      expect(trGroups[0].title).toBe('KİMLİK & HESAP');
    });

    it('builds pending and committed batch JSON payloads with accurate summary counts', () => {
      const pending = buildBatchCommitPayload(
        {
          inserted: [{ id: 101 }],
          updated: [{ key: 1, values: { balance: 500 }, oldValues: { balance: 400 } }],
          deleted: [2, 3],
        },
        false
      );
      expect(pending.summary.totalOperations).toBe(4);
      expect(pending.summary.insertedCount).toBe(1);
      expect(pending.summary.updatedCount).toBe(1);
      expect(pending.summary.deletedCount).toBe(2);
      expect('timestamp' in pending).toBe(true);

      const committed = buildBatchCommitPayload({ inserted: [], updated: [], deleted: [5] }, true);
      expect('status' in committed && committed.status).toBe('200 OK (Committed)');
      expect(committed.summary.totalOperations).toBe(1);
    });
  });

  describe('StudioTopBar & RecordInspectorModal', () => {
    it('renders StudioTopBar in TR/EN and fires navigation & control callbacks', () => {
      const onGoHome = vi.fn();
      const onGoDocs = vi.fn();
      const onToggleWizard = vi.fn();
      const onToggleDiagnostics = vi.fn();
      const onToggleLang = vi.fn();
      const onToggleTheme = vi.fn();

      render(
        <StudioTopBar
          isDark={true}
          isTR={true}
          lang="tr"
          isMobile={false}
          wizardOpen={true}
          wizardTab="data"
          rowCount={1000}
          activeColumnCount={15}
          eventLogCount={4}
          onGoHome={onGoHome}
          onGoDocs={onGoDocs}
          onToggleWizard={onToggleWizard}
          onToggleDiagnostics={onToggleDiagnostics}
          onToggleLang={onToggleLang}
          onToggleTheme={onToggleTheme}
        />
      );

      fireEvent.click(screen.getByText(/Ana Sayfa/));
      expect(onGoHome).toHaveBeenCalledTimes(1);

      fireEvent.click(screen.getByText(/Doküman/));
      expect(onGoDocs).toHaveBeenCalledTimes(1);

      fireEvent.click(screen.getByText('TR'));
      expect(onToggleLang).toHaveBeenCalledTimes(1);
    });

    it('renders RecordInspectorModal fields and closes on close button click', () => {
      const onClose = vi.fn();
      render(
        <RecordInspectorModal
          record={{
            id: 42,
            code: 'ACC-100042',
            company: 'Acme Global Holding',
            city: 'Istanbul',
            category: 'FinTech',
            status: 'active',
            tags: ['SOC2', 'GDPR'],
            balance: 10000,
            taxRate: 20,
            netBalance: 8000,
            date: '2025-05-10',
            lastAuditAt: '2025-05-10 10:00',
            cutoffTime: '17:00',
          }}
          isDark={false}
          isTR={false}
          isMobile={false}
          onClose={onClose}
        />
      );

      expect(screen.getByText('ACC-100042')).toBeDefined();
      expect(screen.getByText('Acme Global Holding')).toBeDefined();
      expect(screen.getByText('SOC2, GDPR')).toBeDefined();

      fireEvent.click(screen.getByLabelText('Close Record Inspector'));
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe('Modularity Guard (<= 300 lines per file)', () => {
    it('keeps src/App.tsx and all src/app modules strictly <= 300 lines', () => {
      const appLines = appRaw.split(/\r?\n/).length;
      expect(
        appLines,
        `src/App.tsx exceeded ${MAX_MODULAR_LINES} lines (${appLines})`
      ).toBeLessThanOrEqual(MAX_MODULAR_LINES);

      const entries = Object.entries(appModules);
      expect(entries.length).toBeGreaterThanOrEqual(8);

      for (const [filePath, source] of entries) {
        const lineCount = source.split(/\r?\n/).length;
        expect(
          lineCount,
          `${filePath} exceeded ${MAX_MODULAR_LINES} lines (${lineCount})`
        ).toBeLessThanOrEqual(MAX_MODULAR_LINES);
      }
    });
  });
});
