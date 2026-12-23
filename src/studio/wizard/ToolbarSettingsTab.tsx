import React from 'react';
import { ToolbarButtonDisplayMode } from '../../datagrid';
import { StudioWizardState } from '../types';
import { ToolbarProfileId, WizardPalette } from './wizardTheme';

export interface ToolbarSettingsTabProps {
  isDark: boolean;
  isTR: boolean;
  palette: WizardPalette;
  state: StudioWizardState;
  onChange: (updater: (prev: StudioWizardState) => StudioWizardState) => void;
  onApplyProfile: (profile: ToolbarProfileId) => void;
  onToggleToolbarKey: (key: keyof StudioWizardState['toolbarConfig']) => void;
}

export const ToolbarSettingsTab: React.FC<ToolbarSettingsTabProps> = ({
  isDark,
  isTR,
  palette,
  state,
  onChange,
  onApplyProfile,
  onToggleToolbarKey,
}) => {
  const { cardBg, subtleBorder, textCol, mutedText } = palette;

  const profileBtnStyle: React.CSSProperties = {
    padding: '6px 6px',
    borderRadius: 7,
    border: `1px solid ${subtleBorder}`,
    backgroundColor: 'transparent',
    color: textCol,
    fontSize: 11,
    fontWeight: 700,
    cursor: 'pointer',
  };

  const checklistItems: Array<[keyof StudioWizardState['toolbarConfig'], string]> = [
    ['visible', isTR ? 'Üst Toolbar Çubuğunu Göster' : 'Show Top Toolbar'],
    ['showBrand', isTR ? 'SheetGL Logo & Başlık' : 'SheetGL Brand & Title'],
    ['showAddRow', isTR ? '+ Yeni Satır Ekle Butonu' : '+ Add Row Button'],
    ['showDuplicateRow', isTR ? 'Satır Kopyala Butonu' : 'Duplicate Row Button'],
    ['showDeleteRow', isTR ? 'Satır Sil / Çoklu Sil Butonu' : 'Delete Row Button'],
    ['showUndoRedo', isTR ? 'Geri Al / İleri Al (Undo/Redo)' : 'Undo / Redo Buttons'],
    ['showSearch', isTR ? 'Genel Arama Kutusu (Global Search)' : 'Global Search Input'],
    ['showGroupBy', isTR ? 'Sütuna Göre Grupla Seçici' : 'Group By Selector'],
    ['showClearFilters', isTR ? 'Filtreleri Temizle Butonu' : 'Clear Filters Button'],
    ['showBatchActions', isTR ? 'Değişiklik Özeti Modalı & Toplu Kaydet' : 'Pending Changes Modal & Batch Save'],
    ['showSelectionModeSwitch', isTR ? 'Toolbar Seçim Modu Seçici (Yok/Tekli/Çoklu)' : 'Toolbar Selection Mode Switcher'],
    ['showPermissionsSwitch', isTR ? 'Yetki Modu Seçici' : 'Permissions Mode Switcher'],
    ['showColumnSettings', isTR ? 'Sütunlar Menüsü (Gizle/Sabitle)' : 'Columns Settings Menu'],
    ['showLocaleSwitch', isTR ? 'Dil Değiştirici (TR / EN)' : 'Language Switcher (TR / EN)'],
    ['showThemeSwitch', isTR ? 'Tema Değiştirici (Dark / Light)' : 'Theme Switcher'],
    ['showExportCsv', isTR ? 'CSV Dışa Aktar Butonu' : 'Export CSV Button'],
  ];

  return (
    <>
      <div style={{ padding: 12, borderRadius: 10, backgroundColor: cardBg, border: `1px solid ${subtleBorder}`, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ fontWeight: 800, fontSize: 12 }}>
          {isTR ? 'Hızlı Toolbar Profilleri' : 'Quick Toolbar Profiles'}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
          <button type="button" onClick={() => onApplyProfile('full')} style={profileBtnStyle}>
            {isTR ? 'Tam Kurumsal' : 'Full Enterprise'}
          </button>
          <button type="button" onClick={() => onApplyProfile('minimal')} style={profileBtnStyle}>
            {isTR ? 'Sade (İkon)' : 'Minimal Icons'}
          </button>
          <button type="button" onClick={() => onApplyProfile('readonly')} style={profileBtnStyle}>
            {isTR ? 'Salt İzleyici' : 'Read-Only'}
          </button>
        </div>

        <div style={{ marginTop: 4 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: mutedText, marginBottom: 5 }}>
            {isTR ? 'Toolbar Buton Görünümü:' : 'Toolbar Button Display Mode:'}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
            {(['icon-text', 'icon', 'text'] as ToolbarButtonDisplayMode[]).map((m) => {
              const active = state.toolbarConfig.buttonDisplayMode === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => onChange((prev) => ({ ...prev, toolbarConfig: { ...prev.toolbarConfig, buttonDisplayMode: m } }))}
                  style={{
                    padding: '5px 6px',
                    borderRadius: 6,
                    border: `1px solid ${active ? '#38BDF8' : subtleBorder}`,
                    backgroundColor: active ? (isDark ? 'rgba(56, 189, 248, 0.18)' : 'rgba(2, 132, 199, 0.1)') : 'transparent',
                    color: active ? '#38BDF8' : textCol,
                    fontSize: 11,
                    fontWeight: active ? 800 : 600,
                    cursor: 'pointer',
                  }}
                >
                  {m === 'icon-text' ? (isTR ? 'İkon + Metin' : 'Icon + Text') : m === 'icon' ? (isTR ? 'Sadece İkon' : 'Icon Only') : isTR ? 'Sadece Metin' : 'Text Only'}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div style={{ padding: 12, borderRadius: 10, backgroundColor: cardBg, border: `1px solid ${subtleBorder}`, display: 'flex', flexDirection: 'column', gap: 5 }}>
        <div style={{ fontWeight: 800, fontSize: 12, marginBottom: 4 }}>
          {isTR ? 'Toolbar & Grid Bileşenlerini Aç / Kapat' : 'Toolbar & Grid Elements Checklist'}
        </div>

        {checklistItems.map(([key, label]) => {
          const checked = Boolean(state.toolbarConfig[key]);
          return (
            <label key={key} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 6px', borderRadius: 6, cursor: 'pointer', fontSize: 11.5 }}>
              <input type="checkbox" checked={checked} onChange={() => onToggleToolbarKey(key)} style={{ cursor: 'pointer' }} />
              <span style={{ fontWeight: checked ? 650 : 400 }}>{label}</span>
            </label>
          );
        })}

        <div style={{ height: 1, backgroundColor: subtleBorder, margin: '6px 0' }} />

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 6px', fontSize: 11.5, cursor: 'pointer' }}>
          <input type="checkbox" checked={state.showFormulaBar} onChange={() => onChange((prev) => ({ ...prev, showFormulaBar: !prev.showFormulaBar }))} />
          <span style={{ fontWeight: 650 }}>{isTR ? 'Formül Çubuğunu Göster (fx)' : 'Show Formula Bar (fx)'}</span>
        </label>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 6px', fontSize: 11.5, cursor: 'pointer' }}>
          <input type="checkbox" checked={state.showSummaryRow} onChange={() => onChange((prev) => ({ ...prev, showSummaryRow: !prev.showSummaryRow }))} />
          <span style={{ fontWeight: 650 }}>{isTR ? 'Alt Özet & İstatistik Çubuğunu Göster' : 'Show Summary & Stats Footer'}</span>
        </label>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 6px', fontSize: 11.5, cursor: 'pointer' }}>
          <input type="checkbox" checked={state.lockRejectedRows} onChange={() => onChange((prev) => ({ ...prev, lockRejectedRows: !prev.lockRejectedRows }))} />
          <span style={{ fontWeight: 650, color: '#F59E0B' }}>
            {isTR ? 'İptal Edilen (Cancelled) Satırları Kilitle' : 'Lock Cancelled Rows (Guard Rule)'}
          </span>
        </label>
      </div>
    </>
  );
};
