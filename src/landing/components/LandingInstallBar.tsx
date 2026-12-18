import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { getInstallCommands, SHEETGL_USAGE_SNIPPET } from '../data/landingContent';
import { InstallTabKey, LandingColors } from '../types';

export interface LandingInstallBarProps {
  isDark: boolean;
  isTR: boolean;
  isMobile: boolean;
  colors: LandingColors;
  copiedCmdKey: string | null;
  onCopyCommand: (key: string, text: string) => void;
}

export const LandingInstallBar: React.FC<LandingInstallBarProps> = ({
  isDark,
  isTR,
  isMobile,
  colors,
  copiedCmdKey,
  onCopyCommand,
}) => {
  const [installTab, setInstallTab] = useState<InstallTabKey>('npm');
  const [showQuickUsage, setShowQuickUsage] = useState<boolean>(false);
  const installCommands = getInstallCommands(isTR);
  const currentCmd = installCommands[installTab];

  return (
    <div
      style={{
        maxWidth: 820,
        margin: '0 auto 34px',
        borderRadius: 16,
        border: `1px solid ${colors.cardBorder}`,
        backgroundColor: isDark ? 'rgba(9, 14, 26, 0.92)' : '#FFFFFF',
        boxShadow: isDark
          ? '0 18px 42px -12px rgba(0, 0, 0, 0.65)'
          : '0 12px 32px -10px rgba(15, 23, 42, 0.08)',
        overflow: 'hidden',
        textAlign: 'left',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 8,
          padding: '8px 14px',
          borderBottom: `1px solid ${colors.border}`,
          backgroundColor: isDark ? 'rgba(6, 10, 18, 0.9)' : '#F1F5F9',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
          {(Object.keys(installCommands) as InstallTabKey[]).map((key) => {
            const item = installCommands[key];
            const active = installTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setInstallTab(key)}
                style={{
                  padding: '4px 10px',
                  borderRadius: 8,
                  border: active ? '1px solid rgba(56, 189, 248, 0.45)' : '1px solid transparent',
                  backgroundColor: active
                    ? isDark
                      ? 'rgba(2, 132, 199, 0.22)'
                      : 'rgba(2, 132, 199, 0.12)'
                    : 'transparent',
                  color: active ? (isDark ? '#7DD3FC' : '#0369A1') : colors.muted,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11.5,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowQuickUsage((prev) => !prev)}
          style={{
            padding: '4px 10px',
            borderRadius: 8,
            border: `1px solid ${colors.border}`,
            backgroundColor: showQuickUsage
              ? 'rgba(16, 185, 129, 0.18)'
              : isDark
              ? 'rgba(255, 255, 255, 0.04)'
              : '#FFFFFF',
            color: showQuickUsage ? '#10B981' : colors.text,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11.5,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          {showQuickUsage
            ? isTR
              ? 'Örnek Kodu Gizle'
              : 'Hide Code'
            : isTR
            ? 'Örnek Kullanım (TSX)'
            : 'Code Usage (TSX)'}
        </button>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          padding: '12px 16px',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 13,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, overflowX: 'auto' }}>
          <span style={{ color: '#10B981', fontWeight: 800 }}>$</span>
          <code style={{ color: colors.text, fontWeight: 700, whiteSpace: 'nowrap' }}>
            {currentCmd.cmd}
          </code>
          {!isMobile && (
            <span style={{ fontSize: 11.5, color: colors.muted, fontFamily: 'Inter, sans-serif' }}>
              — {currentCmd.hint}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onCopyCommand(`hero-${installTab}`, currentCmd.cmd)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 12px',
            borderRadius: 8,
            border: `1px solid ${colors.border}`,
            backgroundColor: isDark ? 'rgba(255, 255, 255, 0.06)' : '#F8FAFC',
            color: colors.text,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11.5,
            fontWeight: 700,
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          {copiedCmdKey === `hero-${installTab}` ? (
            <>
              <Check size={13} color="#10B981" />
              <span style={{ color: '#10B981' }}>{isTR ? 'Kopyalandı' : 'Copied'}</span>
            </>
          ) : (
            <>
              <Copy size={13} color="#38BDF8" />
              <span>{isTR ? 'Kopyala' : 'Copy'}</span>
            </>
          )}
        </button>
      </div>

      {showQuickUsage && (
        <div
          style={{
            padding: '12px 16px',
            borderTop: `1px solid ${colors.border}`,
            backgroundColor: isDark ? '#050811' : '#F8FAFC',
          }}
        >
          <pre
            style={{
              margin: 0,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12,
              lineHeight: 1.6,
              color: isDark ? '#A5F3FC' : '#0F172A',
              overflowX: 'auto',
            }}
          >
            <code>{SHEETGL_USAGE_SNIPPET}</code>
          </pre>
        </div>
      )}
    </div>
  );
};
