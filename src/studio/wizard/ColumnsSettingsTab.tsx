import React from 'react';
import { COLUMN_COLOR_PRESET_LIST, ColumnColorPreset, ColumnDef } from '../../datagrid';
import { COLUMN_PRESETS, ColumnPresetId, StudioWizardState } from '../types';
import { CustomColumnBuilder, CustomColumnDefinitionMeta } from '../CustomColumnBuilder';
import { WizardPalette } from './wizardTheme';
import { ColumnGroupColorsCard } from './ColumnGroupColorsCard';

export interface ColumnsSettingsTabProps {
  isDark: boolean;
  isTR: boolean;
  palette: WizardPalette;
  state: StudioWizardState;
  allColumns: ColumnDef[];
  customColumns: CustomColumnDefinitionMeta[];
  onChange: (updater: (prev: StudioWizardState) => StudioWizardState) => void;
  onAddCustomColumn: (meta: CustomColumnDefinitionMeta) => void;
  onRemoveCustomColumn: (colId: string) => void;
  onSetColumnPreset: (preset: ColumnPresetId) => void;
  onStepColumnVariety: (delta: number) => void;
  onToggleColumnId: (colId: string) => void;
}

export const ColumnsSettingsTab: React.FC<ColumnsSettingsTabProps> = ({
  isDark,
  isTR,
  palette,
  state,
  allColumns,
  customColumns,
  onChange,
  onAddCustomColumn,
  onRemoveCustomColumn,
  onSetColumnPreset,
  onStepColumnVariety,
  onToggleColumnId,
}) => {
  const { cardBg, subtleBorder, textCol, mutedText } = palette;

  const presetItems: Array<{ id: ColumnPresetId; label: string }> = [
    { id: 'minimal', label: isTR ? 'Minimal (5 Sütun)' : 'Minimal (5 Cols)' },
    { id: 'finance', label: isTR ? 'Finans Çekirdek (10)' : 'Finance Core (10)' },
    { id: 'enterprise', label: isTR ? 'Kurumsal (16 Sütun)' : 'Enterprise (16 Cols)' },
    { id: 'all', label: isTR ? 'Tüm Sütun Tipleri (25)' : 'All Column Types (25)' },
  ];

  return (
    <>
      <ColumnGroupColorsCard isDark={isDark} isTR={isTR} palette={palette} state={state} onChange={onChange} />

      <CustomColumnBuilder
        isDark={isDark}
        isTR={isTR}
        existingColumnIds={allColumns.map((c) => c.id)}
        customColumns={customColumns}
        onAddCustomColumn={onAddCustomColumn}
        onRemoveCustomColumn={onRemoveCustomColumn}
      />

      {/* Column Variety Stepper & Presets */}
      <div style={{ padding: 12, borderRadius: 10, backgroundColor: cardBg, border: `1px solid ${subtleBorder}`, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: 800, fontSize: 12 }}>{isTR ? 'Sütun Çeşitliliği Sihirbazı' : 'Column Variety Wizard'}</span>
          <span style={{ fontSize: 11.5, fontWeight: 800, color: '#8B5CF6' }}>
            {state.enabledColumnIds.length} / {allColumns.length} {isTR ? 'Sütun Aktif' : 'Active'}
          </span>
        </div>

        <div style={{ display: 'flex', gap: 6 }}>
          <button
            type="button"
            onClick={() => onStepColumnVariety(-2)}
            style={{ flex: 1, padding: '6px 10px', borderRadius: 7, border: `1px solid ${subtleBorder}`, backgroundColor: 'transparent', color: textCol, fontWeight: 750, fontSize: 11.5, cursor: 'pointer' }}
          >
            − {isTR ? 'Sütun Azalt (-2)' : 'Fewer Columns (-2)'}
          </button>
          <button
            type="button"
            onClick={() => onStepColumnVariety(2)}
            style={{ flex: 1, padding: '6px 10px', borderRadius: 7, border: `1px solid ${subtleBorder}`, backgroundColor: 'transparent', color: textCol, fontWeight: 750, fontSize: 11.5, cursor: 'pointer' }}
          >
            + {isTR ? 'Sütun Artır (+2)' : 'More Columns (+2)'}
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 6 }}>
          {presetItems.map((p) => {
            const active = state.columnPreset === p.id && state.enabledColumnIds.length === COLUMN_PRESETS[p.id].length;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onSetColumnPreset(p.id)}
                style={{
                  padding: '6px 8px',
                  borderRadius: 7,
                  border: `1px solid ${active ? '#8B5CF6' : subtleBorder}`,
                  backgroundColor: active ? (isDark ? 'rgba(139, 92, 246, 0.2)' : 'rgba(139, 92, 246, 0.1)') : 'transparent',
                  color: active ? (isDark ? '#DDD6FE' : '#6D28D9') : textCol,
                  fontWeight: active ? 800 : 650,
                  fontSize: 11,
                  cursor: 'pointer',
                }}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Individual Column Checkboxes */}
      <div style={{ padding: 10, borderRadius: 10, backgroundColor: cardBg, border: `1px solid ${subtleBorder}`, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div style={{ fontWeight: 750, fontSize: 11.5, marginBottom: 4 }}>
          {isTR ? 'Tekil Sütun Görünürlüğü & Başlık/Sütun Rengi:' : 'Toggle Columns & Per-Column Header/Cell Color:'}
        </div>
        {allColumns.map((col) => {
          const checked = state.enabledColumnIds.includes(col.id);
          const colOverride = state.columnColorOverrides?.[col.id]?.headerColor || '';
          return (
            <div
              key={col.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 6,
                padding: '5px 8px',
                borderRadius: 6,
                backgroundColor: checked ? (isDark ? 'rgba(255,255,255,0.03)' : 'rgba(15,23,42,0.03)') : 'transparent',
                fontSize: 11.5,
              }}
            >
              <label style={{ display: 'flex', alignItems: 'center', gap: 7, cursor: 'pointer', flex: 1, minWidth: 0 }}>
                <input type="checkbox" checked={checked} onChange={() => onToggleColumnId(col.id)} style={{ cursor: 'pointer' }} />
                <span style={{ fontWeight: checked ? 700 : 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {col.title}
                </span>
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                <select
                  title={isTR ? 'Bu sütuna özel Başlık & Hücre Rengi ata' : 'Override column Header & Cell color'}
                  value={colOverride}
                  onChange={(e) => {
                    const nextPreset = e.target.value as ColumnColorPreset | '';
                    onChange((prev) => ({
                      ...prev,
                      columnColorOverrides: {
                        ...prev.columnColorOverrides,
                        [col.id]: { headerColor: nextPreset, columnColor: nextPreset },
                      },
                    }));
                  }}
                  style={{
                    padding: '2px 4px',
                    borderRadius: 4,
                    border: `1px solid ${colOverride ? '#38BDF8' : subtleBorder}`,
                    backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                    color: colOverride ? '#38BDF8' : mutedText,
                    fontSize: 9.5,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  <option value="">{isTR ? 'Oto Renk' : 'Auto'}</option>
                  {COLUMN_COLOR_PRESET_LIST.map((p) => (
                    <option key={p.id} value={p.id}>
                      🎨 {isTR ? p.labelTR : p.labelEN}
                    </option>
                  ))}
                </select>
                <span style={{ padding: '1px 6px', borderRadius: 4, fontSize: 10, fontWeight: 700, backgroundColor: isDark ? '#0F172A' : '#E2E8F0', color: mutedText, fontFamily: 'monospace' }}>
                  {col.type}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};
