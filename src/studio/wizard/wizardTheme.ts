import { DEFAULT_STUDIO_WIZARD_STATE, StudioWizardState } from '../types';

export interface WizardPalette {
  bg: string;
  cardBg: string;
  borderCol: string;
  subtleBorder: string;
  textCol: string;
  mutedText: string;
}

export function getWizardPalette(isDark: boolean): WizardPalette {
  return {
    bg: isDark ? '#0F172A' : '#FFFFFF',
    cardBg: isDark ? '#1E293B' : '#F8FAFC',
    borderCol: isDark ? '#1E293B' : '#E2E8F0',
    subtleBorder: isDark ? '#334155' : '#CBD5E1',
    textCol: isDark ? '#F9FAFB' : '#0F172A',
    mutedText: isDark ? '#94A3B8' : '#64748B',
  };
}

export type ToolbarProfileId = 'full' | 'minimal' | 'readonly';

export function applyToolbarProfileState(
  prev: StudioWizardState,
  profile: ToolbarProfileId
): StudioWizardState {
  if (profile === 'full') {
    return {
      ...prev,
      toolbarConfig: { ...DEFAULT_STUDIO_WIZARD_STATE.toolbarConfig },
      showFormulaBar: true,
      showSummaryRow: true,
    };
  }
  if (profile === 'minimal') {
    return {
      ...prev,
      toolbarConfig: {
        ...prev.toolbarConfig,
        visible: true,
        buttonDisplayMode: 'icon',
        showBrand: true,
        showAddRow: true,
        showDuplicateRow: false,
        showDeleteRow: true,
        showUndoRedo: true,
        showSearch: true,
        showGroupBy: false,
        showClearFilters: true,
        showBatchActions: true,
        showSelectionModeSwitch: false,
        showPermissionsSwitch: false,
        showColumnSettings: true,
        showLocaleSwitch: false,
        showThemeSwitch: false,
        showExportCsv: false,
      },
      showFormulaBar: false,
      showSummaryRow: true,
    };
  }
  return {
    ...prev,
    toolbarConfig: {
      ...prev.toolbarConfig,
      visible: true,
      buttonDisplayMode: 'icon-text',
      showBrand: true,
      showAddRow: false,
      showDuplicateRow: false,
      showDeleteRow: false,
      showUndoRedo: false,
      showSearch: true,
      showGroupBy: true,
      showClearFilters: true,
      showBatchActions: false,
      showSelectionModeSwitch: false,
      showPermissionsSwitch: false,
      showColumnSettings: true,
      showLocaleSwitch: true,
      showThemeSwitch: true,
      showExportCsv: true,
    },
    showFormulaBar: false,
    showSummaryRow: true,
  };
}
