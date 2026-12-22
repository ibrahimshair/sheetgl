import React from 'react';
import { StudioWizardTab } from '../../studio/types';

export interface StudioTopBarProps {
  isDark: boolean;
  isTR: boolean;
  lang: 'tr' | 'en';
  isMobile: boolean;
  wizardOpen: boolean;
  wizardTab: StudioWizardTab;
  rowCount: number;
  activeColumnCount: number;
  eventLogCount: number;
  onGoHome: () => void;
  onGoDocs: () => void;
  onToggleWizard: () => void;
  onToggleDiagnostics: () => void;
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

export const StudioTopBar: React.FC<StudioTopBarProps> = ({
  isDark,
  isTR,
  lang,
  isMobile,
  wizardOpen,
  wizardTab,
  rowCount,
  activeColumnCount,
  eventLogCount,
  onGoHome,
  onGoDocs,
  onToggleWizard,
  onToggleDiagnostics,
  onToggleLang,
  onToggleTheme,
}) => {
  const wizardActive = wizardOpen && wizardTab !== 'diagnostics';
  const diagnosticsActive = wizardOpen && wizardTab === 'diagnostics';

  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
        padding: isMobile ? '6px 10px' : '6px 14px',
        backgroundColor: isDark ? '#0D111A' : '#FFFFFF',
        borderBottom: `1px solid ${isDark ? 'rgba(134, 59, 255, 0.25)' : 'rgba(134, 59, 255, 0.16)'}`,
        flexShrink: 0,
        overflowX: 'auto',
        userSelect: 'none',
        zIndex: 250,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
        <button
          type="button"
          onClick={onGoHome}
          style={{
            padding: isMobile ? '4px 8px' : '4px 10px',
            borderRadius: 7,
            border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'}`,
            backgroundColor: isDark ? 'rgba(134, 59, 255, 0.15)' : 'rgba(134, 59, 255, 0.08)',
            color: isDark ? '#E9D5FF' : '#7E14FF',
            fontWeight: 750,
            fontSize: 11.5,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            whiteSpace: 'nowrap',
          }}
        >
          <span>🏠 {isMobile ? (isTR ? 'Ana Sayfa' : 'Home') : isTR ? 'Ana Sayfa (/)' : 'Home (/)'}</span>
        </button>

        <button
          type="button"
          onClick={onGoDocs}
          style={{
            padding: isMobile ? '4px 8px' : '4px 9px',
            borderRadius: 7,
            border: `1px solid ${isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'}`,
            backgroundColor: 'transparent',
            color: isDark ? '#CBD5E1' : '#334155',
            fontWeight: 650,
            fontSize: 11.5,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          📚 {isTR ? 'Doküman' : 'Docs'}
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
        <button
          type="button"
          onClick={onToggleWizard}
          style={{
            padding: isMobile ? '4px 8px' : '4px 10px',
            borderRadius: 7,
            border: `1px solid ${wizardActive ? '#8B5CF6' : isDark ? '#334155' : '#CBD5E1'}`,
            backgroundColor: wizardActive
              ? isDark
                ? 'rgba(139, 92, 246, 0.22)'
                : 'rgba(139, 92, 246, 0.12)'
              : 'transparent',
            color: wizardActive
              ? isDark
                ? '#DDD6FE'
                : '#6D28D9'
              : isDark
              ? '#E2E8F0'
              : '#1E293B',
            fontSize: 11.5,
            fontWeight: 800,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            whiteSpace: 'nowrap',
          }}
        >
          <span>🪄</span>
          <span>
            {isMobile
              ? isTR
                ? `Sihirbaz (${activeColumnCount})`
                : `Wizard (${activeColumnCount})`
              : isTR
              ? `Sihirbaz (${rowCount.toLocaleString()} Satır · ${activeColumnCount} Sütun)`
              : `Wizard (${rowCount.toLocaleString()} Rows · ${activeColumnCount} Cols)`}
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleDiagnostics}
          style={{
            padding: '4px 8px',
            borderRadius: 6,
            border: `1px solid ${diagnosticsActive ? '#38BDF8' : isDark ? '#334155' : '#CBD5E1'}`,
            backgroundColor: diagnosticsActive
              ? isDark
                ? 'rgba(56, 189, 248, 0.18)'
                : 'rgba(2, 132, 199, 0.1)'
              : 'transparent',
            color: diagnosticsActive ? '#38BDF8' : isDark ? '#E2E8F0' : '#1E293B',
            fontSize: 11,
            fontWeight: 700,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
          title={isTR ? 'Canlı FPS, Bellek ve Olay Konsolu' : 'Live FPS, Memory & Event Console'}
        >
          ⚡ {isMobile ? `(${eventLogCount})` : `${isTR ? 'Diagnostik' : 'Diagnostics'} (${eventLogCount})`}
        </button>

        <button
          type="button"
          onClick={onToggleLang}
          style={{
            padding: '4px 8px',
            borderRadius: 6,
            border: `1px solid ${isDark ? '#334155' : '#CBD5E1'}`,
            backgroundColor: 'transparent',
            color: isDark ? '#F9FAFB' : '#0F172A',
            fontSize: 11,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          {lang.toUpperCase()}
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          style={{
            padding: '4px 8px',
            borderRadius: 6,
            border: `1px solid ${isDark ? '#334155' : '#CBD5E1'}`,
            backgroundColor: 'transparent',
            color: isDark ? '#FBBF24' : '#0F172A',
            fontSize: 11,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          {isDark ? '🌙' : '☀️'}
        </button>
      </div>
    </header>
  );
};
