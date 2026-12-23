import React from 'react';
import { RowSelectionMode } from '../../datagrid';
import { DatasetFillMode, StudioWizardState } from '../types';
import { WizardPalette } from './wizardTheme';

const ROW_COUNT_PRESETS = [0, 10, 50, 250, 1000, 10000, 50000, 100000];

export interface DataSelectionTabProps {
  isDark: boolean;
  isTR: boolean;
  palette: WizardPalette;
  state: StudioWizardState;
  onSetFillMode: (mode: DatasetFillMode) => void;
  onSetRowCount: (count: number) => void;
  onSetSelectionMode: (mode: RowSelectionMode) => void;
}

export const DataSelectionTab: React.FC<DataSelectionTabProps> = ({
  isDark,
  isTR,
  palette,
  state,
  onSetFillMode,
  onSetRowCount,
  onSetSelectionMode,
}) => {
  const { cardBg, subtleBorder, textCol, mutedText } = palette;

  const fillOptions: Array<{ id: DatasetFillMode; title: string; desc: string }> = [
    {
      id: 'populated',
      title: isTR ? '🟢 Tam Dolu Veri Seti (Populated)' : '🟢 Fully Populated Dataset',
      desc: isTR
        ? 'Tüm hücreler zengin kurumsal ve finansal verilerle doldurulur.'
        : 'All cells are populated with realistic enterprise & financial records.',
    },
    {
      id: 'sparse',
      title: isTR ? '🟡 Kısmen Boş / Seyrek Veri (Sparse Nulls)' : '🟡 Partially Empty / Sparse Dataset',
      desc: isTR
        ? 'Hücrelerin ~%35’i boş (null) bırakılır; boş filtre ve validasyon testi için.'
        : '~35% of cells are left empty/null to test blank filtering & validation.',
    },
    {
      id: 'empty',
      title: isTR ? '⚪ Tamamen Boş Tablo (Empty DataGrid - 0 Satır)' : '⚪ Completely Empty Table (0 Rows)',
      desc: isTR
        ? '0 satırlı boş bir DataGrid tablosu oluşturur; sıfırdan satır eklemeyi test edin.'
        : 'Renders an empty DataGrid with 0 rows to test empty state & row insertion.',
    },
  ];

  const selectionOptions: Array<{ mode: RowSelectionMode; title: string; desc: string }> = [
    {
      mode: 'multiple',
      title: isTR ? '☑️ Çoklu Seçim (Multiple Choice - Checkbox)' : '☑️ Multiple Choice (Checkbox)',
      desc: isTR
        ? 'Sol sütuna onay kutuları ve Tümünü Seç başlığı ekler. Çoklu satır silmeyi destekler.'
        : 'Adds row checkboxes & Select-All header. Enables multi-row batch deletion.',
    },
    {
      mode: 'single',
      title: isTR ? '🔘 Tekli Seçim (Single Choice - Radio)' : '🔘 Single Choice (Radio Button)',
      desc: isTR
        ? 'Sol sütuna radyo butonu ekler; aynı anda yalnızca 1 satır seçilebilir.'
        : 'Adds radio buttons; only a single row can be selected at a time.',
    },
    {
      mode: 'none',
      title: isTR ? '⬜ Satır Seçim Sütunu Yok (Standart Hücre Aralığı)' : '⬜ No Row Selection Column',
      desc: isTR
        ? 'Sol seçim sütununu gizler, yalnızca Excel tipi hücre aralığı seçimi çalışır.'
        : 'Hides the selection column; uses standard spreadsheet cell range selection.',
    },
  ];

  return (
    <>
      {/* 1. Dataset Fill State */}
      <div style={{ padding: 12, borderRadius: 10, backgroundColor: cardBg, border: `1px solid ${subtleBorder}`, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ fontWeight: 800, fontSize: 12 }}>
          1. {isTR ? 'Veri Doluluk Durumu (Boş / Dolu Tablo Testi)' : 'Dataset Fill State (Empty / Populated)'}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {fillOptions.map((opt) => {
            const active = state.datasetFillMode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSetFillMode(opt.id)}
                style={{
                  textAlign: 'left',
                  padding: '8px 10px',
                  borderRadius: 8,
                  border: `1px solid ${active ? '#8B5CF6' : subtleBorder}`,
                  backgroundColor: active ? (isDark ? 'rgba(139, 92, 246, 0.16)' : 'rgba(139, 92, 246, 0.08)') : 'transparent',
                  color: textCol,
                  cursor: 'pointer',
                }}
              >
                <div style={{ fontWeight: 750, fontSize: 11.5 }}>{opt.title}</div>
                <div style={{ fontSize: 10.5, color: mutedText, marginTop: 2 }}>{opt.desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Row Count Stepper & Presets */}
      <div style={{ padding: 12, borderRadius: 10, backgroundColor: cardBg, border: `1px solid ${subtleBorder}`, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: 800, fontSize: 12 }}>2. {isTR ? 'Veri / Satır Sayısı' : 'Row Count'}</span>
          <span style={{ padding: '2px 8px', borderRadius: 999, backgroundColor: isDark ? 'rgba(56, 189, 248, 0.16)' : 'rgba(2, 132, 199, 0.12)', color: '#38BDF8', fontWeight: 800, fontSize: 11.5 }}>
            {state.rowCount.toLocaleString()} {isTR ? 'Satır' : 'Rows'}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <button
            type="button"
            onClick={() => onSetRowCount(state.rowCount - (state.rowCount > 1000 ? 1000 : 50))}
            style={{ padding: '6px 10px', borderRadius: 7, border: `1px solid ${subtleBorder}`, backgroundColor: 'transparent', color: textCol, fontWeight: 750, fontSize: 11.5, cursor: 'pointer' }}
          >
            − {isTR ? 'Azalt' : 'Decrease'}
          </button>
          <input
            type="range"
            aria-label={isTR ? 'Satır sayısı' : 'Row count'}
            min={0}
            max={100000}
            step={50}
            value={state.rowCount}
            onChange={(e) => onSetRowCount(Number(e.target.value))}
            style={{ flex: 1, cursor: 'pointer' }}
          />
          <button
            type="button"
            onClick={() => onSetRowCount(state.rowCount + (state.rowCount >= 1000 ? 1000 : 100))}
            style={{ padding: '6px 10px', borderRadius: 7, border: `1px solid ${subtleBorder}`, backgroundColor: 'transparent', color: textCol, fontWeight: 750, fontSize: 11.5, cursor: 'pointer' }}
          >
            + {isTR ? 'Artır' : 'Increase'}
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 5 }}>
          {ROW_COUNT_PRESETS.map((cnt) => {
            const active = state.rowCount === cnt;
            return (
              <button
                key={cnt}
                type="button"
                onClick={() => onSetRowCount(cnt)}
                style={{
                  padding: '5px 4px',
                  borderRadius: 6,
                  border: `1px solid ${active ? '#38BDF8' : subtleBorder}`,
                  backgroundColor: active ? (isDark ? 'rgba(56, 189, 248, 0.2)' : 'rgba(2, 132, 199, 0.12)') : 'transparent',
                  color: active ? '#38BDF8' : textCol,
                  fontWeight: active ? 800 : 600,
                  fontSize: 11,
                  cursor: 'pointer',
                }}
              >
                {cnt === 0 ? (isTR ? '0 (Boş)' : '0 (Empty)') : cnt.toLocaleString()}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Row Selection Mode */}
      <div style={{ padding: 12, borderRadius: 10, backgroundColor: cardBg, border: `1px solid ${subtleBorder}`, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ fontWeight: 800, fontSize: 12 }}>
          3. {isTR ? 'Satır Seçim Modu (Tekli & Çoklu Seçim)' : 'Row Selection Mode (Single & Multiple Choice)'}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {selectionOptions.map((item) => {
            const active = state.selectionMode === item.mode;
            return (
              <button
                key={item.mode}
                type="button"
                onClick={() => onSetSelectionMode(item.mode)}
                style={{
                  textAlign: 'left',
                  padding: '8px 10px',
                  borderRadius: 8,
                  border: `1px solid ${active ? '#10B981' : subtleBorder}`,
                  backgroundColor: active ? (isDark ? 'rgba(16, 185, 129, 0.16)' : 'rgba(16, 185, 129, 0.08)') : 'transparent',
                  color: textCol,
                  cursor: 'pointer',
                }}
              >
                <div style={{ fontWeight: 750, fontSize: 11.5 }}>{item.title}</div>
                <div style={{ fontSize: 10.5, color: mutedText, marginTop: 2 }}>{item.desc}</div>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};
