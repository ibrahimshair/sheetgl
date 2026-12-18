import React from 'react';
import { GITHUB_REPO_URL } from '../theme';
import { LandingColors } from '../types';

export interface LandingMobileDrawerProps {
  isDark: boolean;
  isTR: boolean;
  colors: LandingColors;
  onClose: () => void;
  onScrollToSection: (id: string) => void;
  onOpenDocs: () => void;
}

export const LandingMobileDrawer: React.FC<LandingMobileDrawerProps> = ({
  isDark,
  isTR,
  colors,
  onClose,
  onScrollToSection,
  onOpenDocs,
}) => {
  const drawerBtnStyle: React.CSSProperties = {
    textAlign: 'left',
    padding: '10px 12px',
    borderRadius: 8,
    border: 'none',
    backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)',
    color: colors.text,
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
  };

  const items = [
    { label: `⚡ ${isTR ? 'Özellikler' : 'Features'}`, action: () => onScrollToSection('features') },
    { label: `📐 ${isTR ? 'Canlı Tablo Önizleme' : 'Live Grid Preview'}`, action: () => onScrollToSection('preview') },
    { label: `📚 ${isTR ? 'Dokümantasyon (/documentation)' : 'Documentation (/documentation)'}`, action: onOpenDocs },
    { label: `❓ ${isTR ? 'Sıkça Sorulan Sorular' : 'FAQ'}`, action: () => onScrollToSection('faq') },
  ];

  return (
    <div
      style={{
        padding: '12px 16px 16px',
        borderTop: `1px solid ${colors.border}`,
        backgroundColor: isDark ? 'rgba(6, 7, 11, 0.96)' : 'rgba(255, 255, 255, 0.98)',
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
      }}
    >
      {items.map((item) => (
        <button
          key={item.label}
          type="button"
          onClick={() => {
            onClose();
            item.action();
          }}
          style={drawerBtnStyle}
        >
          {item.label}
        </button>
      ))}
      <a
        href={GITHUB_REPO_URL}
        target="_blank"
        rel="noopener noreferrer"
        style={{ ...drawerBtnStyle, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}
      >
        <span>🐙 GitHub (umitunc/sheetgl)</span>
      </a>
    </div>
  );
};
