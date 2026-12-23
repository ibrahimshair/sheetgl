import React, { useState, useEffect } from 'react';
import { ColumnDef, GridEventLogEntry } from '../datagrid';
import {
  COLUMN_PRESETS,
  ColumnPresetId,
  DatasetFillMode,
  DEFAULT_STUDIO_WIZARD_STATE,
  StudioWizardState,
  StudioWizardTab,
} from './types';
import { DiagnosticsPanel } from './DiagnosticsPanel';
import { CustomColumnDefinitionMeta } from './CustomColumnBuilder';
import {
  applyToolbarProfileState,
  getWizardPalette,
  ToolbarProfileId,
} from './wizard/wizardTheme';
import { DataSelectionTab } from './wizard/DataSelectionTab';
import { ColumnsSettingsTab } from './wizard/ColumnsSettingsTab';
import { ToolbarSettingsTab } from './wizard/ToolbarSettingsTab';

export interface StudioWizardDrawerProps {
  open: boolean;
  activeTab: StudioWizardTab;
  onTabChange: (tab: StudioWizardTab) => void;
  onClose: () => void;
  isDark: boolean;
  isTR: boolean;
  state: StudioWizardState;
  onChange: (updater: (prev: StudioWizardState) => StudioWizardState) => void;
  allColumns: ColumnDef[];
  customColumns: CustomColumnDefinitionMeta[];
  onAddCustomColumn: (meta: CustomColumnDefinitionMeta) => void;
  onRemoveCustomColumn: (colId: string) => void;
  selectedRowCount: number;
  eventLogs: GridEventLogEntry[];
  lastSavePayload?: unknown;
  onClearLogs: () => void;
}

export const StudioWizardDrawer: React.FC<StudioWizardDrawerProps> = ({
  open,
  activeTab,
  onTabChange,
  onClose,
  isDark,
  isTR,
  state,
  onChange,
  allColumns,
  customColumns,
  onAddCustomColumn,
  onRemoveCustomColumn,
  selectedRowCount,
  eventLogs,
  lastSavePayload,
  onClearLogs,
}) => {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 860 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 860);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  if (!open) return null;

  const palette = getWizardPalette(isDark);
  const { bg, borderCol, subtleBorder, textCol, mutedText } = palette;

  const setFillMode = (mode: DatasetFillMode) => {
    onChange((prev) => ({
      ...prev,
      datasetFillMode: mode,
      rowCount: mode === 'empty' ? 0 : prev.rowCount === 0 ? 1000 : prev.rowCount,
    }));
  };

  const setRowCount = (count: number) => {
    const clamped = Math.max(0, Math.min(200000, count));
    onChange((prev) => ({
      ...prev,
      rowCount: clamped,
      datasetFillMode:
        clamped === 0 ? 'empty' : prev.datasetFillMode === 'empty' ? 'populated' : prev.datasetFillMode,
    }));
  };

  const setColumnPreset = (preset: ColumnPresetId) => {
    onChange((prev) => ({ ...prev, columnPreset: preset, enabledColumnIds: [...COLUMN_PRESETS[preset]] }));
  };

  const toggleColumnId = (colId: string) => {
    onChange((prev) => {
      const exists = prev.enabledColumnIds.includes(colId);
      if (exists && prev.enabledColumnIds.length <= 1) return prev;
      return {
        ...prev,
        enabledColumnIds: exists
          ? prev.enabledColumnIds.filter((id) => id !== colId)
          : [...prev.enabledColumnIds, colId],
      };
    });
  };

  const stepColumnVariety = (delta: number) => {
    onChange((prev) => {
      const allIds = allColumns.map((c) => c.id);
      const targetCount = Math.max(1, Math.min(allIds.length, prev.enabledColumnIds.length + delta));
      return { ...prev, enabledColumnIds: allIds.slice(0, targetCount) };
    });
  };

  const toggleToolbarKey = (key: keyof StudioWizardState['toolbarConfig']) => {
    onChange((prev) => ({
      ...prev,
      toolbarConfig: { ...prev.toolbarConfig, [key]: !prev.toolbarConfig[key] },
    }));
  };

  const applyToolbarProfile = (profile: ToolbarProfileId) => {
    onChange((prev) => applyToolbarProfileState(prev, profile));
  };

  const tabs: Array<{ id: StudioWizardTab; label: string }> = [
    { id: 'data', label: isTR ? '📊 Veri & Seçim' : '📊 Data & Select' },
    { id: 'columns', label: isTR ? `🧱 Sütun (${state.enabledColumnIds.length})` : `🧱 Cols (${state.enabledColumnIds.length})` },
    { id: 'toolbar', label: '🧰 Toolbar' },
    { id: 'diagnostics', label: isTR ? '⚡ Diagnostik' : '⚡ Diagnostics' },
  ];

  return (
    <>
      {isMobile && (
        <div
          onClick={onClose}
          style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0, 0, 0, 0.55)', backdropFilter: 'blur(3px)', zIndex: 550 }}
        />
      )}
      <aside
        style={{
          position: isMobile ? 'fixed' : 'relative',
          top: isMobile ? 0 : undefined,
          right: isMobile ? 0 : undefined,
          bottom: isMobile ? 0 : undefined,
          width: isMobile ? 'min(390px, 92vw)' : 390,
          height: '100%',
          backgroundColor: bg,
          color: textCol,
          borderLeft: `1px solid ${borderCol}`,
          display: 'flex',
          flexDirection: 'column',
          flexShrink: 0,
          zIndex: isMobile ? 560 : 200,
          boxShadow: isDark ? '-12px 0 36px rgba(0,0,0,0.55)' : '-8px 0 24px rgba(15,23,42,0.12)',
        }}
      >
        {/* Drawer Header */}
        <div style={{ padding: '12px 14px', borderBottom: `1px solid ${borderCol}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: 13.5, display: 'flex', alignItems: 'center', gap: 6 }}>
              <span>🪄</span>
              <span>{isTR ? 'Stüdyo Sihirbazı & Diagnostik Çekmecesi' : 'Studio Wizard & Diagnostics'}</span>
            </div>
            <div style={{ fontSize: 11, color: mutedText, marginTop: 2 }}>
              {isTR ? 'Veri boyutu, sütun çeşitliliği, seçim modu ve toolbar kontrolü' : 'Configure dataset, column variety, selection & toolbar'}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <button
              type="button"
              onClick={() => onChange(() => ({ ...DEFAULT_STUDIO_WIZARD_STATE }))}
              title={isTR ? 'Varsayılan ayarlara sıfırla' : 'Reset to defaults'}
              style={{ padding: '4px 8px', borderRadius: 6, border: `1px solid ${subtleBorder}`, backgroundColor: 'transparent', color: mutedText, fontSize: 10.5, fontWeight: 700, cursor: 'pointer' }}
            >
              {isTR ? 'Sıfırla' : 'Reset'}
            </button>
            <button
              type="button"
              aria-label={isTR ? 'Sihirbazı Kapat' : 'Close Studio Wizard'}
              onClick={onClose}
              style={{ width: 26, height: 26, borderRadius: 6, border: `1px solid ${subtleBorder}`, backgroundColor: 'transparent', color: textCol, cursor: 'pointer', fontWeight: 800, fontSize: 12 }}
            >
              ✕
            </button>
          </div>
        </div>

        {/* 4-Tab Navigation Bar */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4, padding: '8px 10px', borderBottom: `1px solid ${borderCol}`, backgroundColor: isDark ? 'rgba(15, 23, 42, 0.6)' : '#F8FAFC' }}>
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                style={{
                  padding: '6px 4px',
                  borderRadius: 7,
                  border: `1px solid ${active ? '#8B5CF6' : 'transparent'}`,
                  backgroundColor: active ? (isDark ? 'rgba(139, 92, 246, 0.2)' : 'rgba(139, 92, 246, 0.1)') : 'transparent',
                  color: active ? (isDark ? '#DDD6FE' : '#6D28D9') : mutedText,
                  fontSize: 11,
                  fontWeight: active ? 800 : 650,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: 14, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {activeTab === 'data' && (
            <DataSelectionTab
              isDark={isDark}
              isTR={isTR}
              palette={palette}
              state={state}
              onSetFillMode={setFillMode}
              onSetRowCount={setRowCount}
              onSetSelectionMode={(mode) => onChange((prev) => ({ ...prev, selectionMode: mode }))}
            />
          )}

          {activeTab === 'columns' && (
            <ColumnsSettingsTab
              isDark={isDark}
              isTR={isTR}
              palette={palette}
              state={state}
              allColumns={allColumns}
              customColumns={customColumns}
              onChange={onChange}
              onAddCustomColumn={onAddCustomColumn}
              onRemoveCustomColumn={onRemoveCustomColumn}
              onSetColumnPreset={setColumnPreset}
              onStepColumnVariety={stepColumnVariety}
              onToggleColumnId={toggleColumnId}
            />
          )}

          {activeTab === 'toolbar' && (
            <ToolbarSettingsTab
              isDark={isDark}
              isTR={isTR}
              palette={palette}
              state={state}
              onChange={onChange}
              onApplyProfile={applyToolbarProfile}
              onToggleToolbarKey={toggleToolbarKey}
            />
          )}

          {activeTab === 'diagnostics' && (
            <DiagnosticsPanel
              isDark={isDark}
              isTR={isTR}
              activeRowCount={state.rowCount}
              activeColumnCount={state.enabledColumnIds.length}
              selectedRowCount={selectedRowCount}
              datasetFillMode={state.datasetFillMode}
              eventLogs={eventLogs}
              lastSavePayload={lastSavePayload}
              onClearLogs={onClearLogs}
              onRunStressTest={(rows) => setRowCount(rows)}
            />
          )}
        </div>
      </aside>
    </>
  );
};
