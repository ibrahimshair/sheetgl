import React from 'react';
import { getLandingFeatures, getLandingStats } from '../data/landingContent';
import { LandingColors } from '../types';

export interface LandingOverviewAndFeaturesProps {
  isDark: boolean;
  isTR: boolean;
  isMobile: boolean;
  colors: LandingColors;
}

export const LandingOverviewAndFeatures: React.FC<LandingOverviewAndFeaturesProps> = ({
  isDark,
  isTR,
  isMobile,
  colors,
}) => {
  const stats = getLandingStats(isTR);
  const features = getLandingFeatures(isTR);

  return (
    <>
      {/* What is SheetGL & Verifiable Metrics (GEO + AEO) */}
      <section
        id="overview"
        style={{
          maxWidth: 1120,
          margin: '0 auto',
          padding: isMobile ? '24px 14px 16px' : '32px 24px 20px',
        }}
      >
        <div
          style={{
            padding: isMobile ? '22px 18px' : '28px 32px',
            borderRadius: 16,
            backgroundColor: colors.card,
            border: `1px solid ${colors.cardBorder}`,
            backdropFilter: 'blur(10px)',
          }}
        >
          <h2
            style={{
              fontSize: isMobile ? 20 : 24,
              fontWeight: 800,
              marginTop: 0,
              marginBottom: 10,
              letterSpacing: '-0.02em',
            }}
          >
            {isTR ? 'SheetGL Nedir?' : 'What is SheetGL?'}
          </h2>
          <p
            style={{
              fontSize: 15,
              lineHeight: 1.68,
              color: colors.muted,
              marginTop: 0,
              marginBottom: 20,
            }}
          >
            {isTR
              ? 'SheetGL, Trunçgil Teknoloji tarafından geliştirilen, React 18 ve 19 için sıfır bağımlılıklı ve MIT lisanslı bir HTML5 Canvas & WebGL Excel DataGrid kütüphanesidir. Binlerce DOM düğümü yerine tek bir Canvas katmanı kullanarak 100.000+ satırı 60 FPS hızında işler; 25 yerleşik sütun türü, Excel Fill Handle, Batch CRUD ve SSRM sunar.'
              : 'SheetGL is a zero-dependency, MIT-licensed HTML5 Canvas & WebGL Excel DataGrid library for React 18 and 19 developed by Trunçgil Teknoloji. By painting visible cells onto a single Canvas layer instead of thousands of DOM nodes, it renders 100,000+ rows at 60 FPS with 25 column types, Excel Fill Handle, Batch CRUD, and SSRM.'}
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(5, 1fr)',
              gap: 12,
            }}
          >
            {stats.map((stat, idx) => (
              <div
                key={idx}
                style={{
                  padding: '12px 14px',
                  borderRadius: 12,
                  border: `1px solid ${colors.border}`,
                  backgroundColor: isDark ? 'rgba(6, 7, 11, 0.55)' : 'rgba(248, 250, 252, 0.9)',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontSize: 18,
                    fontWeight: 900,
                    fontFamily: "'JetBrains Mono', monospace",
                    color: isDark ? '#38BDF8' : '#2563EB',
                    marginBottom: 4,
                  }}
                >
                  {stat.value}
                </div>
                <div style={{ fontSize: 12, fontWeight: 600, color: colors.muted }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Pillars Grid */}
      <section
        id="features"
        style={{
          maxWidth: 1260,
          margin: '0 auto',
          padding: isMobile ? '32px 14px 48px' : '48px 24px 64px',
        }}
      >
        <h2
          style={{
            textAlign: 'center',
            fontSize: isMobile ? 24 : 32,
            fontWeight: 800,
            marginBottom: isMobile ? 24 : 36,
            letterSpacing: '-0.02em',
          }}
        >
          {isTR ? 'Kurumsal Mimari ve Öne Çıkan Yetenekler' : 'Enterprise Architecture & Capabilities'}
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: isMobile ? 14 : 20,
          }}
        >
          {features.map((f, i) => (
            <article
              key={i}
              style={{
                padding: 24,
                borderRadius: 14,
                backgroundColor: colors.card,
                border: `1px solid ${colors.cardBorder}`,
                backdropFilter: 'blur(10px)',
                boxShadow: isDark
                  ? '0 8px 24px rgba(0, 0, 0, 0.3)'
                  : '0 4px 16px rgba(134, 59, 255, 0.06)',
                transition: 'transform 0.2s ease, border-color 0.2s ease',
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 22,
                  marginBottom: 14,
                  backgroundColor: isDark ? 'rgba(134, 59, 255, 0.16)' : 'rgba(134, 59, 255, 0.1)',
                  border: `1px solid ${colors.cardBorder}`,
                }}
              >
                {f.icon}
              </div>
              <h3 style={{ fontWeight: 800, fontSize: 16.5, marginTop: 0, marginBottom: 8, color: colors.text }}>
                {f.title}
              </h3>
              <p style={{ fontSize: 13.5, color: colors.muted, lineHeight: 1.65, margin: 0 }}>{f.desc}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};
