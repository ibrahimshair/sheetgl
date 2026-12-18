import React from 'react';
import { SheetGLLogo, SHEETGL_VERSION } from '../../datagrid';
import { GITHUB_REPO_URL } from '../theme';
import { LandingColors, LandingLang } from '../types';
import { GitHubIcon } from './GitHubIcon';
import { LandingMobileDrawer } from './LandingMobileDrawer';

export interface LandingHeaderProps {
  isDark: boolean;
  isTR: boolean;
  lang: LandingLang;
  isMobile: boolean;
  mobileMenuOpen: boolean;
  colors: LandingColors;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
  onScrollToSection: (id: string) => void;
  onOpenDocs: () => void;
  onOpenStudio: () => void;
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

export const LandingHeader: React.FC<LandingHeaderProps> = ({
  isDark,
  isTR,
  lang,
  isMobile,
  mobileMenuOpen,
  colors,
  onToggleMobileMenu,
  onCloseMobileMenu,
  onScrollToSection,
  onOpenDocs,
  onOpenStudio,
  onToggleLang,
  onToggleTheme,
}) => {
  const navBtnColor = isDark ? '#D1D5DB' : '#374151';
  const navBtnStyle: React.CSSProperties = {
    background: 'none',
    border: 'none',
    color: navBtnColor,
    fontSize: 14,
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'color 0.15s ease',
  };

  const navItems = [
    { label: isTR ? 'Özellikler' : 'Features', action: () => onScrollToSection('features') },
    { label: 'Demo', action: () => onScrollToSection('preview') },
    { label: isTR ? 'Dokümantasyon' : 'Docs', action: onOpenDocs },
    { label: isTR ? 'SSS' : 'FAQ', action: () => onScrollToSection('faq') },
  ];

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 500,
        width: '100%',
        backgroundColor: colors.navBg,
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: `1px solid ${colors.border}`,
        userSelect: 'none',
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: isMobile ? '0 14px' : '0 24px',
          height: isMobile ? 60 : 68,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
        }}
      >
        {/* Brand Logo */}
        <div
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{ display: 'flex', alignItems: 'center', gap: isMobile ? 8 : 10, cursor: 'pointer', flexShrink: 0 }}
        >
          <SheetGLLogo size={isMobile ? 26 : 30} glow={true} />
          <div style={{ display: 'flex', alignItems: 'baseline', gap: isMobile ? 5 : 8 }}>
            <span
              style={{
                fontSize: isMobile ? 19 : 22,
                fontWeight: 900,
                letterSpacing: '-0.035em',
                color: colors.text,
                fontFamily: "-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif",
              }}
            >
              Sheet
              <span
                style={{
                  background: 'linear-gradient(110deg, #c4b5fd 0%, #a855f7 32%, #818cf8 68%, #38bdf8 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                GL
              </span>
            </span>
            <span
              style={{
                fontSize: isMobile ? 11 : 12,
                fontWeight: 600,
                fontFamily: "'JetBrains Mono', monospace",
                color: isDark ? '#38BDF8' : '#7C3AED',
                letterSpacing: '-0.02em',
                opacity: 0.92,
              }}
            >
              v{SHEETGL_VERSION}
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        {!isMobile && (
          <nav style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                style={navBtnStyle}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#38BDF8')}
                onMouseLeave={(e) => (e.currentTarget.style.color = navBtnColor)}
              >
                {item.label}
              </button>
            ))}
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                color: navBtnColor,
                fontSize: 14,
                fontWeight: 600,
                textDecoration: 'none',
                transition: 'color 0.15s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#38BDF8')}
              onMouseLeave={(e) => (e.currentTarget.style.color = navBtnColor)}
            >
              <GitHubIcon size={16} />
              <span>GitHub</span>
            </a>
          </nav>
        )}

        {/* Right Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? 6 : 10, flexShrink: 0 }}>
          {!isMobile && (
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub Repository (umitunc/sheetgl)"
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                border: `1px solid ${colors.border}`,
                backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.04)',
                color: colors.text,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
                transition: 'transform 0.15s ease, border-color 0.15s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#38BDF8')}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = colors.border)}
            >
              <GitHubIcon size={18} />
            </a>
          )}

          <button
            type="button"
            onClick={onToggleLang}
            title={isTR ? 'Dili İngilizceye çevir' : 'Switch to Turkish'}
            style={{
              padding: isMobile ? '5px 8px' : '6px 10px',
              borderRadius: 8,
              border: `1px solid ${colors.border}`,
              backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.04)',
              color: colors.text,
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {lang.toUpperCase()}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            title={isTR ? 'Temayı Değiştir' : 'Toggle Theme'}
            style={{
              width: isMobile ? 34 : 38,
              height: isMobile ? 34 : 38,
              borderRadius: 10,
              border: `1px solid ${colors.border}`,
              backgroundColor: isDark ? '#0D111A' : '#F1F5F9',
              color: isDark ? '#FBBF24' : '#6B21A8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: isMobile ? 14 : 16,
              cursor: 'pointer',
              transition: 'transform 0.15s ease',
            }}
          >
            {isDark ? '☀️' : '🌙'}
          </button>

          <button
            type="button"
            onClick={onOpenStudio}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: isMobile ? 5 : 8,
              padding: isMobile ? '7px 13px' : '10px 20px',
              borderRadius: 999,
              border: 'none',
              background: 'linear-gradient(135deg, #1D4ED8 0%, #0284C7 60%, #06B6D4 100%)',
              color: '#FFFFFF',
              fontWeight: 700,
              fontSize: isMobile ? 12.5 : 13.5,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              boxShadow: isDark ? '0 4px 18px rgba(2, 132, 199, 0.45)' : '0 4px 14px rgba(2, 132, 199, 0.3)',
              transition: 'transform 0.18s ease, box-shadow 0.18s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-1px)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            <span>{isMobile ? (isTR ? 'Stüdyo' : 'Studio') : isTR ? 'Uygulamaya Git' : 'Launch Studio'}</span>
            <span style={{ fontSize: isMobile ? 13 : 15 }}>→</span>
          </button>

          {isMobile && (
            <button
              type="button"
              onClick={onToggleMobileMenu}
              aria-label="Toggle Menu"
              style={{
                width: 34,
                height: 34,
                borderRadius: 9,
                border: `1px solid ${colors.border}`,
                backgroundColor: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.04)',
                color: colors.text,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 16,
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Collapsible Drawer */}
      {isMobile && mobileMenuOpen && (
        <LandingMobileDrawer
          isDark={isDark}
          isTR={isTR}
          colors={colors}
          onClose={onCloseMobileMenu}
          onScrollToSection={onScrollToSection}
          onOpenDocs={onOpenDocs}
        />
      )}
    </header>
  );
};
