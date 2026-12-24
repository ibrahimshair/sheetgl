import React from 'react';

export interface TelemetryMetricsGridProps {
  isTR: boolean;
  fps: number;
  frameTimeMs: number;
  activeRowCount: number;
  activeColumnCount: number;
  selectedRowCount: number;
  datasetFillMode: string;
  estimatedMemMb: number;
  cardBg: string;
  borderCol: string;
  mutedText: string;
}

export const TelemetryMetricsGrid: React.FC<TelemetryMetricsGridProps> = ({
  isTR,
  fps,
  frameTimeMs,
  activeRowCount,
  activeColumnCount,
  selectedRowCount,
  datasetFillMode,
  estimatedMemMb,
  cardBg,
  borderCol,
  mutedText,
}) => {
  const cardStyle: React.CSSProperties = {
    padding: '10px 12px',
    borderRadius: 10,
    backgroundColor: cardBg,
    border: `1px solid ${borderCol}`,
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
      <div style={cardStyle}>
        <div style={{ fontSize: 10.5, fontWeight: 700, color: mutedText }}>
          {isTR ? 'CANLI FPS / KARE SÜRESİ' : 'LIVE FPS / FRAME TIME'}
        </div>
        <div
          style={{
            fontSize: 18,
            fontWeight: 800,
            color: fps >= 50 ? '#10B981' : fps >= 30 ? '#F59E0B' : '#EF4444',
            marginTop: 2,
          }}
        >
          {fps} FPS{' '}
          <span style={{ fontSize: 11, fontWeight: 600, color: mutedText }}>({frameTimeMs} ms)</span>
        </div>
      </div>

      <div style={cardStyle}>
        <div style={{ fontSize: 10.5, fontWeight: 700, color: mutedText }}>
          {isTR ? 'AKTİF MATRİS HÜCRESİ' : 'ACTIVE MATRIX CELLS'}
        </div>
        <div style={{ fontSize: 17, fontWeight: 800, color: '#38BDF8', marginTop: 2 }}>
          {(activeRowCount * activeColumnCount).toLocaleString()}
        </div>
        <div style={{ fontSize: 10.5, color: mutedText }}>
          {activeRowCount.toLocaleString()} × {activeColumnCount} {isTR ? 'sütun' : 'cols'}
        </div>
      </div>

      <div style={cardStyle}>
        <div style={{ fontSize: 10.5, fontWeight: 700, color: mutedText }}>
          {isTR ? 'SEÇİLİ SATIRLAR' : 'SELECTED ROWS'}
        </div>
        <div style={{ fontSize: 17, fontWeight: 800, color: '#A855F7', marginTop: 2 }}>
          {selectedRowCount.toLocaleString()}
        </div>
        <div style={{ fontSize: 10.5, color: mutedText }}>
          {isTR ? 'Durum:' : 'Fill:'} {datasetFillMode.toUpperCase()}
        </div>
      </div>

      <div style={cardStyle}>
        <div style={{ fontSize: 10.5, fontWeight: 700, color: mutedText }}>
          {isTR ? 'TAHMİNİ BELLEK (HEAP)' : 'EST. MEMORY FOOTPRINT'}
        </div>
        <div style={{ fontSize: 17, fontWeight: 800, color: '#F59E0B', marginTop: 2 }}>
          ~{estimatedMemMb} MB
        </div>
        <div style={{ fontSize: 10.5, color: mutedText }}>Canvas 2D Virtual Viewport</div>
      </div>
    </div>
  );
};
