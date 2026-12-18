import React from 'react';
import { SHEETGL_VERSION } from '../../datagrid';
import { getComparisonRows, getLandingFaqs } from '../data/landingContent';
import { LandingColors } from '../types';

export interface LandingComparisonAndFaqProps {
  isDark: boolean;
  isTR: boolean;
  isMobile: boolean;
  colors: LandingColors;
}

export const LandingComparisonAndFaq: React.FC<LandingComparisonAndFaqProps> = ({
  isDark,
  isTR,
  isMobile,
  colors,
}) => {
  const rows = getComparisonRows(isTR);
  const faqs = getLandingFaqs(isTR);

  return (
    <>
      {/* Comparison Table (GEO + AEO Table Snippet) */}
      <section
        id="comparison"
        style={{
          maxWidth: 1120,
          margin: '0 auto',
          padding: isMobile ? '8px 14px 48px' : '8px 24px 64px',
        }}
      >
        <h2
          style={{
            textAlign: 'center',
            fontSize: isMobile ? 22 : 28,
            fontWeight: 800,
            marginBottom: 10,
            letterSpacing: '-0.02em',
          }}
        >
          {isTR
            ? 'SheetGL; AG Grid, DevExtreme ve Handsontable ile Nasıl Karşılaştırılır?'
            : 'How Does SheetGL Compare to AG Grid, DevExtreme & Handsontable?'}
        </h2>
        <p
          style={{
            textAlign: 'center',
            fontSize: 14.5,
            color: colors.muted,
            maxWidth: 740,
            margin: '0 auto 24px',
            lineHeight: 1.6,
          }}
        >
          {isTR
            ? 'Ticari lisans maliyeti olmadan kurumsal Excel deneyimi ve yüksek Canvas performansı arayan React ekipleri için teknik karşılaştırma.'
            : 'A side-by-side technical comparison for React teams evaluating zero-cost MIT alternatives to commercial enterprise data grids.'}
        </p>
        <div
          style={{
            overflowX: 'auto',
            borderRadius: 14,
            border: `1px solid ${colors.cardBorder}`,
            backgroundColor: colors.card,
          }}
        >
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: 13.5,
              textAlign: 'left',
              minWidth: 640,
            }}
          >
            <thead>
              <tr
                style={{
                  borderBottom: `1px solid ${colors.border}`,
                  backgroundColor: isDark ? 'rgba(134, 59, 255, 0.1)' : 'rgba(134, 59, 255, 0.05)',
                }}
              >
                <th scope="col" style={{ padding: '14px 16px', fontWeight: 800 }}>
                  {isTR ? 'Özellik' : 'Capability'}
                </th>
                <th scope="col" style={{ padding: '14px 16px', fontWeight: 800, color: isDark ? '#38BDF8' : '#2563EB' }}>
                  SheetGL (v{SHEETGL_VERSION})
                </th>
                <th scope="col" style={{ padding: '14px 16px', fontWeight: 700, color: colors.muted }}>
                  AG Grid Enterprise
                </th>
                <th scope="col" style={{ padding: '14px 16px', fontWeight: 700, color: colors.muted }}>
                  DevExtreme DataGrid
                </th>
                <th scope="col" style={{ padding: '14px 16px', fontWeight: 700, color: colors.muted }}>
                  Handsontable
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr key={idx} style={{ borderBottom: `1px solid ${colors.border}` }}>
                  <td style={{ padding: '12px 16px', fontWeight: 700 }}>{row.cap}</td>
                  <td style={{ padding: '12px 16px', fontWeight: 700, color: isDark ? '#34D399' : '#059669' }}>
                    {row.sheetgl}
                  </td>
                  <td style={{ padding: '12px 16px', color: colors.muted }}>{row.ag}</td>
                  <td style={{ padding: '12px 16px', color: colors.muted }}>{row.dev}</td>
                  <td style={{ padding: '12px 16px', color: colors.muted }}>{row.hot}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ Section (AEO + JSON-LD Synced) */}
      <section id="faq" style={{ maxWidth: 880, margin: '0 auto', padding: '16px 24px 72px' }}>
        <h2
          style={{
            textAlign: 'center',
            fontSize: 28,
            fontWeight: 800,
            marginBottom: 32,
            letterSpacing: '-0.02em',
          }}
        >
          {isTR ? 'Sıkça Sorulan Sorular' : 'Frequently Asked Questions'}
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {faqs.map((faq, idx) => (
            <article
              key={idx}
              style={{
                padding: '20px 24px',
                borderRadius: 14,
                backgroundColor: colors.card,
                border: `1px solid ${colors.border}`,
              }}
            >
              <h3 style={{ fontWeight: 700, fontSize: 15.5, marginTop: 0, marginBottom: 8, color: colors.text }}>
                {faq.q}
              </h3>
              <p style={{ fontSize: 14, color: colors.muted, lineHeight: 1.6, margin: 0 }}>{faq.a}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};
