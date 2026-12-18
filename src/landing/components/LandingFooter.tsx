import React from 'react';
import { Copy, Check } from 'lucide-react';
import { SheetGLLogo, SHEETGL_VERSION } from '../../datagrid';
import { FOOTER_CLI_COMMANDS } from '../data/landingContent';
import { GITHUB_REPO_URL } from '../theme';
import { LandingColors } from '../types';

export interface LandingFooterProps {
  isDark: boolean;
  isTR: boolean;
  colors: LandingColors;
  copiedCmdKey: string | null;
  onCopyCommand: (key: string, text: string) => void;
  onOpenDocs: () => void;
  onOpenStudio: () => void;
}

export const LandingFooter: React.FC<LandingFooterProps> = ({
  isDark,
  isTR,
  colors,
  copiedCmdKey,
  onCopyCommand,
  onOpenDocs,
  onOpenStudio,
}) => {
  return (
    <footer
      style={{
        borderTop: `1px solid ${colors.border}`,
        padding: '32px 24px',
        textAlign: 'center',
        fontSize: 13,
        color: colors.muted,
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 10 }}>
        <SheetGLLogo size={18} />
        <span style={{ fontWeight: 800, color: colors.text }}>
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
            fontSize: 11.5,
            fontWeight: 600,
            fontFamily: "'JetBrains Mono', monospace",
            color: isDark ? '#38BDF8' : '#7C3AED',
            opacity: 0.9,
          }}
        >
          v{SHEETGL_VERSION}
        </span>
        <span>•</span>
        <span>Next-Gen WebGL & Canvas DataGrid for React</span>
      </div>

      <nav
        aria-label="Footer Links"
        style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px 16px', marginBottom: 10, fontSize: 12.5 }}
      >
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          style={{ color: colors.muted, textDecoration: 'none' }}
        >
          {isTR ? 'Ana Sayfa (/)' : 'Home (/)'}
        </a>
        <a
          href="/documentation"
          onClick={(e) => {
            e.preventDefault();
            onOpenDocs();
          }}
          style={{ color: colors.muted, textDecoration: 'none' }}
        >
          {isTR ? 'Dokümantasyon (/documentation)' : 'Documentation (/documentation)'}
        </a>
        <a
          href="/demo"
          onClick={(e) => {
            e.preventDefault();
            onOpenStudio();
          }}
          style={{ color: colors.muted, textDecoration: 'none' }}
        >
          {isTR ? 'Canlı Demo (/demo)' : 'Live Demo (/demo)'}
        </a>
        <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer" style={{ color: colors.muted, textDecoration: 'none' }}>
          GitHub
        </a>
        <a href="/llms.txt" target="_blank" rel="noreferrer" style={{ color: colors.muted, textDecoration: 'none' }}>
          LLMs.txt (GEO)
        </a>
        <a href="/sitemap.xml" target="_blank" rel="noreferrer" style={{ color: colors.muted, textDecoration: 'none' }}>
          Sitemap
        </a>
      </nav>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          marginBottom: 14,
        }}
      >
        {FOOTER_CLI_COMMANDS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onCopyCommand(item.id, item.cmd)}
            title={isTR ? 'Panoya kopyala' : 'Copy to clipboard'}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '5px 11px',
              borderRadius: 8,
              border: `1px solid ${colors.border}`,
              backgroundColor: isDark ? 'rgba(15, 23, 42, 0.75)' : '#FFFFFF',
              color: colors.text,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11.5,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <span style={{ color: '#10B981', fontWeight: 800 }}>$</span>
            <span>{item.cmd}</span>
            {copiedCmdKey === item.id ? <Check size={12} color="#10B981" /> : <Copy size={12} color={colors.muted} />}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
        <span>MIT License • © {new Date().getFullYear()} SheetGL</span>
        <span>•</span>
        <span>
          Crafted with ❤️ by{' '}
          <a
            href="https://www.truncgil.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: isDark ? '#FDBA74' : '#EA580C', fontWeight: 800, textDecoration: 'none' }}
          >
            🍊 Trunçgil Teknoloji
          </a>
        </span>
      </div>
    </footer>
  );
};
