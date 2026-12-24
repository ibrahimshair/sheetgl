import React, { useState } from 'react';
import {
  COLUMN_COLOR_PRESET_LIST,
  ColumnColorPreset,
  ColumnDef,
  ColumnType,
} from '../datagrid';
import {
  ALL_COLUMN_TYPES,
  buildCustomColumnDef,
  generateCustomColumnSampleValue,
} from './customColumn/customColumnHelpers';
import { CustomColumnList } from './customColumn/CustomColumnList';

export { generateCustomColumnSampleValue };

export interface CustomColumnDefinitionMeta {
  columnDef: ColumnDef;
  autoFill: 'sample' | 'empty';
}

export interface CustomColumnBuilderProps {
  isDark: boolean;
  isTR: boolean;
  existingColumnIds: string[];
  customColumns: CustomColumnDefinitionMeta[];
  onAddCustomColumn: (meta: CustomColumnDefinitionMeta) => void;
  onRemoveCustomColumn: (colId: string) => void;
}

export const CustomColumnBuilder: React.FC<CustomColumnBuilderProps> = ({
  isDark,
  isTR,
  existingColumnIds,
  customColumns,
  onAddCustomColumn,
  onRemoveCustomColumn,
}) => {
  const [expanded, setExpanded] = useState<boolean>(true);
  const [title, setTitle] = useState<string>(isTR ? 'Risk Seviyesi' : 'Risk Level');
  const [customId, setCustomId] = useState<string>('');
  const [type, setType] = useState<ColumnType>('select');
  const [width, setWidth] = useState<number>(155);
  const [pinned, setPinned] = useState<'none' | 'left' | 'right'>('none');
  const [currencySymbol, setCurrencySymbol] = useState<string>('₺');
  const [optionsRaw, setOptionsRaw] = useState<string>(
    isTR ? 'Düşük, Orta, Yüksek, Kritik' : 'Low, Medium, High, Critical'
  );
  const [autoFill, setAutoFill] = useState<'sample' | 'empty'>('sample');
  const [headerGroup, setHeaderGroup] = useState<string>('financials');
  const [colorPreset, setColorPreset] = useState<ColumnColorPreset | ''>('rose');
  const [isRequired, setIsRequired] = useState<boolean>(false);
  const [isReadonly, setIsReadonly] = useState<boolean>(false);

  const cardBg = isDark ? '#1E293B' : '#F8FAFC';
  const inputBg = isDark ? '#0F172A' : '#FFFFFF';
  const subtleBorder = isDark ? '#334155' : '#CBD5E1';
  const textCol = isDark ? '#F9FAFB' : '#0F172A';
  const mutedText = isDark ? '#94A3B8' : '#64748B';
  const inputStyle: React.CSSProperties = {
    width: '100%',
    boxSizing: 'border-box',
    padding: '6px 8px',
    borderRadius: 6,
    border: `1px solid ${subtleBorder}`,
    backgroundColor: inputBg,
    color: textCol,
    fontSize: 11.5,
  };
  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: 10.5,
    fontWeight: 700,
    color: mutedText,
    marginBottom: 3,
  };

  const needsOptions =
    type === 'select' || type === 'dropdown' || type === 'multiselect' || type === 'lookup';

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const columnDef = buildCustomColumnDef({
      title,
      customId,
      type,
      width,
      pinned,
      headerGroup,
      colorPreset,
      currencySymbol,
      optionsRaw,
      isRequired,
      isReadonly,
      isTR,
      existingColumnIds,
    });
    onAddCustomColumn({ columnDef, autoFill });
    setTitle(isTR ? `Özel Sütun ${customColumns.length + 2}` : `Custom Field ${customColumns.length + 2}`);
    setCustomId('');
  };

  return (
    <div
      style={{
        padding: 12,
        borderRadius: 10,
        backgroundColor: cardBg,
        border: `1px solid ${isDark ? 'rgba(139, 92, 246, 0.4)' : 'rgba(139, 92, 246, 0.3)'}`,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
      }}
    >
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
          background: 'none',
          border: 'none',
          padding: 0,
          width: '100%',
          textAlign: 'left',
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span>✨</span>
          <span style={{ fontWeight: 800, fontSize: 12, color: isDark ? '#DDD6FE' : '#6D28D9' }}>
            {isTR ? 'Özel Sütun Ekle (Custom Column Builder)' : 'Add Custom Column Builder'}
          </span>
        </span>
        <span style={{ fontSize: 11, fontWeight: 700, color: mutedText }}>{expanded ? '▲' : '▼'}</span>
      </button>

      {expanded && (
        <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 6 }}>
            <div>
              <label style={labelStyle}>{isTR ? 'Sütun Başlığı *' : 'Column Title *'}</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={isTR ? 'Örn: Kredi Limiti' : 'e.g. Credit Limit'}
                required
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>{isTR ? 'Alan Kodu (ID)' : 'Field ID (Optional)'}</label>
              <input
                type="text"
                value={customId}
                onChange={(e) => setCustomId(e.target.value)}
                placeholder={isTR ? 'Otomatik' : 'Auto slug'}
                style={{ ...inputStyle, fontFamily: 'monospace' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 0.65fr', gap: 6 }}>
            <div>
              <label style={labelStyle}>{isTR ? 'Sütun Veri Tipi (21 Tip)' : 'Column Data Type'}</label>
              <select value={type} onChange={(e) => setType(e.target.value as ColumnType)} style={inputStyle}>
                {ALL_COLUMN_TYPES.map((t) => (
                  <option key={t.type} value={t.type}>
                    {isTR ? t.labelTR : t.labelEN}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label style={labelStyle}>{isTR ? 'Genişlik (px)' : 'Width (px)'}</label>
              <input type="number" min={70} max={360} value={width} onChange={(e) => setWidth(Number(e.target.value))} style={inputStyle} />
            </div>
          </div>

          {needsOptions && (
            <div>
              <label style={labelStyle}>{isTR ? 'Seçenekler (Virgülle Ayırın)' : 'Options (Comma-separated)'}</label>
              <input type="text" value={optionsRaw} onChange={(e) => setOptionsRaw(e.target.value)} style={inputStyle} />
            </div>
          )}

          {type === 'currency' && (
            <div>
              <label style={labelStyle}>{isTR ? 'Para Birimi Sembolü' : 'Currency Symbol'}</label>
              <input type="text" value={currencySymbol} onChange={(e) => setCurrencySymbol(e.target.value)} style={{ ...inputStyle, width: 80 }} />
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
            <div>
              <label style={labelStyle}>{isTR ? 'Sabitleme (Pin)' : 'Pin Column'}</label>
              <select value={pinned} onChange={(e) => setPinned(e.target.value as 'none' | 'left' | 'right')} style={inputStyle}>
                <option value="none">{isTR ? 'Serbest (Yok)' : 'None'}</option>
                <option value="left">{isTR ? 'Sola Sabitle (Left)' : 'Pin Left'}</option>
                <option value="right">{isTR ? 'Sağa Sabitle (Right)' : 'Pin Right'}</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>{isTR ? 'Satır Verisi' : 'Initial Row Data'}</label>
              <select value={autoFill} onChange={(e) => setAutoFill(e.target.value as 'sample' | 'empty')} style={inputStyle}>
                <option value="sample">{isTR ? 'Örnek Veri Üret' : 'Generate Samples'}</option>
                <option value="empty">{isTR ? 'Boş Başlat (Null)' : 'Start Empty (Null)'}</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
            <div>
              <label style={labelStyle}>{isTR ? 'Sütun Grubu (Header Group)' : 'Column Group'}</label>
              <select value={headerGroup} onChange={(e) => setHeaderGroup(e.target.value)} style={inputStyle}>
                <option value="">{isTR ? 'Grupsuz (Tam Boy)' : 'No Group (Full Height)'}</option>
                <option value="identity">{isTR ? 'Kimlik & Hesap' : 'Account Identity'}</option>
                <option value="organization">{isTR ? 'Organizasyon & Bölge' : 'Organization & Region'}</option>
                <option value="financials">{isTR ? 'Finansal Metrikler' : 'Financial Metrics'}</option>
                <option value="performance">{isTR ? 'Performans & Trend' : 'Performance & KPI'}</option>
                <option value="timeline">{isTR ? 'Zaman & Denetim' : 'Timeline & Audit'}</option>
                <option value="contact">{isTR ? 'İletişim & Aksiyon' : 'Contact & Actions'}</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>{isTR ? 'Sütun Rengi (Dark/Light)' : 'Column Color (Dark/Light)'}</label>
              <select value={colorPreset} onChange={(e) => setColorPreset(e.target.value as ColumnColorPreset | '')} style={inputStyle}>
                <option value="">{isTR ? 'Grup Rengini Miras Al' : 'Inherit Group Color'}</option>
                {COLUMN_COLOR_PRESET_LIST.map((p) => (
                  <option key={p.id} value={p.id}>
                    {isTR ? p.labelTR : p.labelEN} ({p.id})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 11 }}>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 5, cursor: 'pointer' }}>
              <input type="checkbox" checked={isRequired} onChange={(e) => setIsRequired(e.target.checked)} />
              <span>{isTR ? 'Zorunlu Alan (Required)' : 'Required Validation'}</span>
            </label>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 5, cursor: 'pointer' }}>
              <input type="checkbox" checked={isReadonly} onChange={(e) => setIsReadonly(e.target.checked)} />
              <span>{isTR ? 'Salt Okunur (Readonly)' : 'Read-Only'}</span>
            </label>
          </div>

          <button
            type="submit"
            style={{
              marginTop: 2,
              padding: '8px 12px',
              borderRadius: 8,
              border: 'none',
              background: 'linear-gradient(135deg, #8B5CF6, #6366F1)',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: 12,
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(139, 92, 246, 0.35)',
            }}
          >
            + {isTR ? 'Tabloya Özel Sütun Ekle' : 'Add Custom Column to Grid'}
          </button>
        </form>
      )}

      <CustomColumnList
        isTR={isTR}
        inputBg={inputBg}
        subtleBorder={subtleBorder}
        mutedText={mutedText}
        customColumns={customColumns}
        onRemoveCustomColumn={onRemoveCustomColumn}
      />
    </div>
  );
};
