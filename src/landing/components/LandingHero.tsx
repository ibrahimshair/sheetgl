import React from 'react';
import { SheetGL, ColumnDef, SheetGLLogo } from '../../datagrid';
import { GITHUB_REPO_URL } from '../theme';
import { LandingColors, LandingLang } from '../types';
import { GitHubIcon } from './GitHubIcon';
import { LandingInstallBar } from './LandingInstallBar';

export interface LandingHeroProps {
  isDark: boolean;
  isTR: boolean;
  lang: LandingLang;
  isMobile: boolean;
  colors: LandingColors;
  demoData: Record<string, unknown>[];
  demoColumns: ColumnDef[];
  copiedCmdKey: string | null;
  onCopyCommand: (key: string, text: string) => void;
  onOpenStudio: () => void;
  onOpenDocs: () => void;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  isDark,
  isTR,
  lang,
  isMobile,
  colors,
  demoData,
  demoColumns,
  copiedCmdKey,
  onCopyCommand,
  onOpenStudio,
  onOpenDocs,
}) => {
  return (
    <section
      style={{
        maxWidth: 1260,
        margin: '0 auto',
        padding: isMobile ? '28px 14px 24px' : '44px 24px 32px',
        textAlign: 'center',
        position: 'relative',
      }}
    >
      {/* Hero Emblem */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: isMobile ? 16 : 24,
          pointerEvents: 'none',
        }}
      >
        <SheetGLLogo size={isMobile ? 96 : 134} glow={true} style={{ opacity: isDark ? 0.92 : 0.95 }} />
      </div>

      {/* Hero Title */}
      <h1
        className={isDark ? 'hero-title-dark' : 'hero-title-light'}
        style={{
          fontSize: 'clamp(30px, 5.5vw, 68px)',
          fontWeight: 800,
          lineHeight: 1.12,
          margin: '0 auto 18px',
          maxWidth: 1040,
          letterSpacing: '-0.035em',
        }}
      >
        {isTR ? (
          <>
            React İçin Yeni Nesil{' '}
            <span className={isDark ? 'hero-gradient-span-dark' : 'hero-gradient-span-light'}>
              Ultra Hızlı Excel
            </span>{' '}
            DataGrid
          </>
        ) : (
          <>
            The Ultra-Fast{' '}
            <span className={isDark ? 'hero-gradient-span-dark' : 'hero-gradient-span-light'}>
              Excel-Grade DataGrid
            </span>{' '}
            for React
          </>
        )}
      </h1>

      {/* Hero Subtitle */}
      <p
        style={{
          fontSize: 17.5,
          color: colors.muted,
          maxWidth: 820,
          margin: '0 auto 34px',
          lineHeight: 1.7,
          fontWeight: 400,
        }}
      >
        {isTR
          ? '100.000+ satırda takılmayan yüksek hızlı Canvas performansı. Akıllı hücre çoğaltma, Excel kısayolları ve kurumsal veri yönetimi tek bir bileşende.'
          : 'Ultra-smooth Canvas performance across 100,000+ rows. Smart fill handles, Excel shortcuts, and enterprise-grade data management in a single component.'}
      </p>

      {/* CTA Actions */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 28 }}>
        <button
          type="button"
          onClick={onOpenStudio}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '13px 26px',
            borderRadius: 999,
            border: 'none',
            background: 'linear-gradient(135deg, #1D4ED8 0%, #0284C7 60%, #06B6D4 100%)',
            color: '#FFFFFF',
            fontWeight: 800,
            fontSize: 14.5,
            cursor: 'pointer',
            boxShadow: '0 8px 24px rgba(2, 132, 199, 0.4)',
            transition: 'transform 0.18s ease',
          }}
        >
          <span>{isTR ? 'Stüdyoyu Başlat' : 'Launch Studio'}</span>
          <span>→</span>
        </button>

        <button
          type="button"
          onClick={onOpenDocs}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '13px 22px',
            borderRadius: 999,
            border: `1px solid ${colors.border}`,
            backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : '#FFFFFF',
            color: colors.text,
            fontWeight: 700,
            fontSize: 14.5,
            cursor: 'pointer',
            transition: 'background-color 0.18s ease',
          }}
        >
          <span>{isTR ? 'Dokümantasyon' : 'Documentation'}</span>
        </button>

        <a
          href={GITHUB_REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '13px 22px',
            borderRadius: 999,
            border: `1px solid ${colors.border}`,
            backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : '#FFFFFF',
            color: colors.text,
            fontWeight: 700,
            fontSize: 14.5,
            textDecoration: 'none',
            cursor: 'pointer',
            transition: 'background-color 0.18s ease, border-color 0.18s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#38BDF8')}
          onMouseLeave={(e) => (e.currentTarget.style.borderColor = colors.border)}
        >
          <GitHubIcon size={17} />
          <span>GitHub</span>
        </a>
      </div>

      {/* CLI & Quick Usage Bar */}
      <LandingInstallBar
        isDark={isDark}
        isTR={isTR}
        isMobile={isMobile}
        colors={colors}
        copiedCmdKey={copiedCmdKey}
        onCopyCommand={onCopyCommand}
      />

      {/* Live Preview Header */}
      <div
        id="preview"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          maxWidth: 1220,
          margin: '0 auto 12px',
          padding: '0 4px',
          fontSize: 12,
          color: colors.muted,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700 }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: '#10B981',
              boxShadow: '0 0 8px #10B981',
              flexShrink: 0,
            }}
          />
          <span style={{ color: colors.text }}>
            {isTR ? 'Canlı İnteraktif Önizleme (Aşağıdaki Tabloyu Deneyin)' : 'Live Interactive Preview (Try the Grid Below)'}
          </span>
        </div>
        {!isMobile && (
          <span style={{ fontSize: 11.5 }}>
            {isTR ? 'Fill Handle • Satır Ekle/Sil • Çoklu Seçim' : 'Fill Handle • Add/Delete • Multi Select'}
          </span>
        )}
      </div>

      {/* Embedded Live Preview */}
      <div
        style={{
          height: isMobile ? 440 : 540,
          borderRadius: isMobile ? 12 : 16,
          overflow: 'hidden',
          border: `1px solid ${colors.cardBorder}`,
          boxShadow: isDark
            ? '0 28px 70px rgba(0, 0, 0, 0.75), 0 0 35px rgba(134, 59, 255, 0.15)'
            : '0 24px 60px rgba(134, 59, 255, 0.15), 0 10px 24px rgba(15, 23, 42, 0.08)',
          textAlign: 'left',
        }}
      >
        <SheetGL
          dataSource={demoData}
          columns={demoColumns}
          theme={isDark ? 'apple-dark' : 'apple-light'}
          locale={lang}
          batchEditMode={true}
        />
      </div>
    </section>
  );
};
