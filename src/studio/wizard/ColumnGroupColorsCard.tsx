import React from 'react';
import { COLUMN_COLOR_PRESET_LIST, ColumnColorPreset } from '../../datagrid';
import { StudioWizardState } from '../types';
import { WizardPalette } from './wizardTheme';

const GROUP_COLOR_ITEMS = [
  { id: 'identity', labelTR: 'Kimlik & Hesap', labelEN: 'Account Identity' },
  { id: 'organization', labelTR: 'Organizasyon & Bölge', labelEN: 'Organization & Region' },
  { id: 'financials', labelTR: 'Finansal Metrikler', labelEN: 'Financial Metrics' },
  { id: 'performance', labelTR: 'Performans & KPI', labelEN: 'Performance & KPI' },
  { id: 'timeline', labelTR: 'Zaman & Denetim', labelEN: 'Timeline & Audit' },
  { id: 'contact', labelTR: 'İletişim & Aksiyon', labelEN: 'Contact & Actions' },
] as const;

export interface ColumnGroupColorsCardProps {
  isDark: boolean;
  isTR: boolean;
  palette: WizardPalette;
  state: StudioWizardState;
  onChange: (updater: (prev: StudioWizardState) => StudioWizardState) => void;
}

export const ColumnGroupColorsCard: React.FC<ColumnGroupColorsCardProps> = ({
  isDark,
  isTR,
  palette,
  state,
  onChange,
}) => {
  const { cardBg, subtleBorder, textCol, mutedText } = palette;

  return (
    <div
      style={{
        padding: 12,
        borderRadius: 10,
        backgroundColor: cardBg,
        border: `1px solid ${isDark ? 'rgba(56, 189, 248, 0.35)' : 'rgba(2, 132, 199, 0.28)'}`,
        display: 'flex',
        flexDirection: 'column',
        gap: 9,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontWeight: 800, fontSize: 12, color: isDark ? '#7DD3FC' : '#0369A1' }}>
          🎨 {isTR ? 'Sütun Grupları & Tema Uyumlu Renkler' : 'Column Groups & Theme Colors'}
        </span>
        <span
          style={{
            fontSize: 10,
            fontWeight: 800,
            padding: '2px 6px',
            borderRadius: 999,
            backgroundColor: isDark ? 'rgba(56, 189, 248, 0.16)' : 'rgba(2, 132, 199, 0.12)',
            color: '#38BDF8',
          }}
        >
          {isDark ? '🌙 Dark Palette' : '☀️ Light Palette'}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 5, fontSize: 11.5 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 7, cursor: 'pointer', fontWeight: 700 }}>
          <input
            type="checkbox"
            checked={state.enableColumnGroups}
            onChange={(e) => onChange((prev) => ({ ...prev, enableColumnGroups: e.target.checked }))}
          />
          <span>{isTR ? 'Üst Sütun Gruplarını Göster (Banded Column Groups)' : 'Enable Banded Column Groups'}</span>
        </label>

        <label style={{ display: 'flex', alignItems: 'center', gap: 7, cursor: 'pointer', fontWeight: 600 }}>
          <input
            type="checkbox"
            checked={state.inheritGroupColumnColors}
            onChange={(e) => onChange((prev) => ({ ...prev, inheritGroupColumnColors: e.target.checked }))}
          />
          <span>
            {isTR
              ? 'Grup Rengini Alt Sütun & Hücrelere Miras Bırak (inheritColumnColors)'
              : 'Inherit Group Colors to Child Headers & Cells'}
          </span>
        </label>
      </div>

      {state.enableColumnGroups && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginTop: 2 }}>
          <div style={{ fontSize: 10.5, fontWeight: 700, color: mutedText }}>
            {isTR
              ? 'Grup Renk Paletleri (Dark & Light Otomatik Uyumlu):'
              : 'Group Color Presets (Auto Dark & Light Adaptive):'}
          </div>
          {GROUP_COLOR_ITEMS.map((grp) => {
            const currentColor = state.groupColorMap[grp.id] || 'blue';
            const swatchObj = COLUMN_COLOR_PRESET_LIST.find((p) => p.id === currentColor);
            return (
              <div
                key={grp.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                  padding: '4px 7px',
                  borderRadius: 6,
                  backgroundColor: isDark ? 'rgba(15, 23, 42, 0.55)' : '#FFFFFF',
                  border: `1px solid ${subtleBorder}`,
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 700 }}>
                  <span style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: swatchObj?.swatch || '#38BDF8', flexShrink: 0 }} />
                  <span>{isTR ? grp.labelTR : grp.labelEN}</span>
                </span>
                <select
                  aria-label={isTR ? `${grp.labelTR} rengi` : `${grp.labelEN} color`}
                  value={currentColor}
                  onChange={(e) => {
                    const val = e.target.value as ColumnColorPreset;
                    onChange((prev) => ({ ...prev, groupColorMap: { ...prev.groupColorMap, [grp.id]: val } }));
                  }}
                  style={{
                    padding: '3px 6px',
                    borderRadius: 5,
                    border: `1px solid ${subtleBorder}`,
                    backgroundColor: isDark ? '#0F172A' : '#F8FAFC',
                    color: textCol,
                    fontSize: 10.5,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {COLUMN_COLOR_PRESET_LIST.map((preset) => (
                    <option key={preset.id} value={preset.id}>
                      {isTR ? preset.labelTR : preset.labelEN}
                    </option>
                  ))}
                </select>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
