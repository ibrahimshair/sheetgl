import React, { useState, useEffect, useCallback } from 'react';
import { ColumnDef } from './datagrid';
import { getLandingColors } from './landing/theme';
import { LandingHeader } from './landing/components/LandingHeader';
import { LandingHero } from './landing/components/LandingHero';
import { LandingOverviewAndFeatures } from './landing/components/LandingOverviewAndFeatures';
import { LandingComparisonAndFaq } from './landing/components/LandingComparisonAndFaq';
import { LandingFooter } from './landing/components/LandingFooter';

export interface LandingPageProps {
  isDark: boolean;
  lang: 'tr' | 'en';
  demoData: any[];
  demoColumns: ColumnDef[];
  onOpenStudio: () => void;
  onOpenDocs: () => void;
  onToggleTheme: () => void;
  onToggleLang: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  isDark,
  lang,
  demoData,
  demoColumns,
  onOpenStudio,
  onOpenDocs,
  onToggleTheme,
  onToggleLang,
}) => {
  const isTR = lang === 'tr';
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 820 : false
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [copiedCmdKey, setCopiedCmdKey] = useState<string | null>(null);

  const copyCommand = useCallback((key: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedCmdKey(key);
    setTimeout(() => {
      setCopiedCmdKey((prev) => (prev === key ? null : prev));
    }, 2000);
  }, []);

  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth < 820;
      setIsMobile(mobile);
      if (!mobile) setMobileMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const colors = getLandingColors(isDark);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div
      style={{
        height: '100%',
        width: '100%',
        overflowY: 'auto',
        overflowX: 'hidden',
        backgroundColor: colors.bg,
        backgroundImage: isDark
          ? 'radial-gradient(ellipse 90% 55% at 50% -8%, rgba(14, 165, 233, 0.16) 0%, rgba(134, 59, 255, 0.22) 35%, rgba(6, 7, 11, 0) 80%), linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px)'
          : 'radial-gradient(ellipse 85% 50% at 50% -5%, rgba(14, 165, 233, 0.1) 0%, rgba(134, 59, 255, 0.12) 35%, rgba(250, 249, 254, 0) 85%), linear-gradient(rgba(134, 59, 255, 0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(134, 59, 255, 0.025) 1px, transparent 1px)',
        backgroundSize: '100% 100%, 40px 40px, 40px 40px',
        color: colors.text,
        transition: 'background-color 0.3s ease, color 0.3s ease',
      }}
    >
      <LandingHeader
        isDark={isDark}
        isTR={isTR}
        lang={lang}
        isMobile={isMobile}
        mobileMenuOpen={mobileMenuOpen}
        colors={colors}
        onToggleMobileMenu={() => setMobileMenuOpen((v) => !v)}
        onCloseMobileMenu={() => setMobileMenuOpen(false)}
        onScrollToSection={scrollToSection}
        onOpenDocs={onOpenDocs}
        onOpenStudio={onOpenStudio}
        onToggleLang={onToggleLang}
        onToggleTheme={onToggleTheme}
      />

      <LandingHero
        isDark={isDark}
        isTR={isTR}
        lang={lang}
        isMobile={isMobile}
        colors={colors}
        demoData={demoData}
        demoColumns={demoColumns}
        copiedCmdKey={copiedCmdKey}
        onCopyCommand={copyCommand}
        onOpenStudio={onOpenStudio}
        onOpenDocs={onOpenDocs}
      />

      <LandingOverviewAndFeatures
        isDark={isDark}
        isTR={isTR}
        isMobile={isMobile}
        colors={colors}
      />

      <LandingComparisonAndFaq
        isDark={isDark}
        isTR={isTR}
        isMobile={isMobile}
        colors={colors}
      />

      <LandingFooter
        isDark={isDark}
        isTR={isTR}
        colors={colors}
        copiedCmdKey={copiedCmdKey}
        onCopyCommand={copyCommand}
        onOpenDocs={onOpenDocs}
        onOpenStudio={onOpenStudio}
      />
    </div>
  );
};
