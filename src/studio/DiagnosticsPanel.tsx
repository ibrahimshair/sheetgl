import React, { useEffect, useRef, useState } from 'react';
import { GridEventLogEntry } from '../datagrid';
import { TelemetryMetricsGrid } from './diagnostics/TelemetryMetricsGrid';
import { EventLogsStream } from './diagnostics/EventLogsStream';

export interface DiagnosticsPanelProps {
  isDark: boolean;
  isTR: boolean;
  activeRowCount: number;
  activeColumnCount: number;
  selectedRowCount: number;
  datasetFillMode: string;
  eventLogs: GridEventLogEntry[];
  lastSavePayload?: unknown;
  onClearLogs: () => void;
  onRunStressTest: (rows: number) => void;
}

export const DiagnosticsPanel: React.FC<DiagnosticsPanelProps> = ({
  isDark,
  isTR,
  activeRowCount,
  activeColumnCount,
  selectedRowCount,
  datasetFillMode,
  eventLogs,
  lastSavePayload,
  onClearLogs,
  onRunStressTest,
}) => {
  const [fps, setFps] = useState<number>(60);
  const [frameTimeMs, setFrameTimeMs] = useState<number>(16.6);
  const [expandedLogIds, setExpandedLogIds] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showLatestPayloadCard, setShowLatestPayloadCard] = useState<boolean>(true);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      frameCount++;
      const elapsed = now - lastTime;
      if (elapsed >= 500) {
        const currentFps = Math.min(144, Math.round((frameCount * 1000) / elapsed));
        const avgFrame = Number((elapsed / Math.max(1, frameCount)).toFixed(1));
        setFps(currentFps);
        setFrameTimeMs(avgFrame);
        frameCount = 0;
        lastTime = now;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const estimatedMemMb = Number(
    ((activeRowCount * activeColumnCount * 28) / (1024 * 1024) + 2.4).toFixed(1)
  );

  const cardBg = isDark ? '#1E293B' : '#F1F5F9';
  const borderCol = isDark ? '#334155' : '#E2E8F0';
  const mutedText = isDark ? '#94A3B8' : '#64748B';

  const copyJson = (id: string, data: unknown) => {
    const jsonStr = typeof data === 'string' ? data : JSON.stringify(data, null, 2);
    try {
      const writePromise = navigator.clipboard?.writeText(jsonStr);
      if (writePromise && typeof writePromise.catch === 'function') {
        writePromise.catch(() => {});
      }
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    setCopiedId(id);
    copyTimerRef.current = setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
      copyTimerRef.current = null;
    }, 1600);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, height: '100%' }}>
      <TelemetryMetricsGrid
        isTR={isTR}
        fps={fps}
        frameTimeMs={frameTimeMs}
        activeRowCount={activeRowCount}
        activeColumnCount={activeColumnCount}
        selectedRowCount={selectedRowCount}
        datasetFillMode={datasetFillMode}
        estimatedMemMb={estimatedMemMb}
        cardBg={cardBg}
        borderCol={borderCol}
        mutedText={mutedText}
      />

      {/* Latest Save / Batch JSON Payload Inspector */}
      <div
        style={{
          padding: '10px 12px',
          borderRadius: 10,
          backgroundColor: isDark ? 'rgba(168, 85, 247, 0.1)' : 'rgba(168, 85, 247, 0.06)',
          border: `1px solid ${isDark ? 'rgba(168, 85, 247, 0.38)' : 'rgba(168, 85, 247, 0.28)'}`,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
          <button
            type="button"
            onClick={() => setShowLatestPayloadCard((v) => !v)}
            aria-expanded={showLatestPayloadCard}
            style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', padding: 0, textAlign: 'left' }}
          >
            <span>📦</span>
            <span style={{ fontSize: 11.5, fontWeight: 800, color: isDark ? '#E9D5FF' : '#6B21A8' }}>
              {isTR ? 'Save / Batch Gönderilen JSON Payload' : 'Last Save / Batch JSON Payload'}
            </span>
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {lastSavePayload !== undefined && lastSavePayload !== null && (
              <button
                type="button"
                onClick={() => copyJson('latest-save', lastSavePayload)}
                style={{
                  padding: '2px 8px',
                  borderRadius: 5,
                  border: '1px solid rgba(168, 85, 247, 0.45)',
                  backgroundColor: 'rgba(168, 85, 247, 0.18)',
                  color: isDark ? '#E9D5FF' : '#6B21A8',
                  fontSize: 10.5,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {copiedId === 'latest-save'
                  ? isTR
                    ? '✓ Kopyalandı'
                    : '✓ Copied'
                  : isTR
                  ? 'JSON Kopyala'
                  : 'Copy JSON'}
              </button>
            )}
            <button
              type="button"
              aria-label={isTR ? 'Payload kartını aç/kapa' : 'Toggle payload card'}
              onClick={() => setShowLatestPayloadCard((v) => !v)}
              style={{ border: 'none', background: 'transparent', color: mutedText, fontSize: 10.5, fontWeight: 700, cursor: 'pointer' }}
            >
              {showLatestPayloadCard ? '▲' : '▼'}
            </button>
          </div>
        </div>

        {showLatestPayloadCard &&
          (lastSavePayload ? (
            <pre
              style={{
                margin: 0,
                padding: 10,
                borderRadius: 8,
                backgroundColor: '#090D16',
                color: '#E2E8F0',
                border: '1px solid rgba(168, 85, 247, 0.3)',
                fontSize: 10.5,
                lineHeight: 1.45,
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
                overflowX: 'auto',
                maxHeight: 185,
              }}
            >
              {JSON.stringify(lastSavePayload, null, 2)}
            </pre>
          ) : (
            <div style={{ fontSize: 11, color: mutedText, lineHeight: 1.4 }}>
              {isTR
                ? '💡 Tabloda bir hücre düzenleyip, satır ekleyip veya silip "Toplu Kaydet" butonuna bastığınızda backend API’ye gönderilen tam JSON payload burada görüntülenecektir.'
                : '💡 Edit a cell, insert or delete rows and click "Batch Save" to inspect the exact JSON payload sent to the backend API.'}
            </div>
          ))}
      </div>

      {/* Stress Test Action Bar */}
      <div
        style={{
          padding: '9px 12px',
          borderRadius: 10,
          backgroundColor: isDark ? 'rgba(56, 189, 248, 0.08)' : 'rgba(2, 132, 199, 0.06)',
          border: `1px solid ${isDark ? 'rgba(56, 189, 248, 0.25)' : 'rgba(2, 132, 199, 0.2)'}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
        }}
      >
        <div>
          <div style={{ fontSize: 11.5, fontWeight: 750, color: isDark ? '#E2E8F0' : '#0F172A' }}>
            🚀 {isTR ? 'Performans Stres Testi' : 'Performance Stress Benchmark'}
          </div>
          <div style={{ fontSize: 10.5, color: mutedText }}>
            {isTR ? '100.000 satır yükleyip yüksek veri performansını test edin' : 'Load 100,000 rows & test large dataset performance'}
          </div>
        </div>
        <button
          type="button"
          onClick={() => onRunStressTest(100000)}
          style={{ padding: '5px 10px', borderRadius: 7, border: 'none', backgroundColor: '#0284C7', color: '#FFFFFF', fontWeight: 750, fontSize: 11, cursor: 'pointer', flexShrink: 0 }}
        >
          {isTR ? '100K Stres Testi' : 'Run 100K Test'}
        </button>
      </div>

      {/* Event Console Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 4, borderTop: `1px solid ${borderCol}` }}>
        <div>
          <div style={{ fontWeight: 800, fontSize: 12 }}>
            ⚡ {isTR ? 'Canlı Olay & Payload Konsolu' : 'Live Event & Payload Console'} ({eventLogs.length})
          </div>
          <div style={{ fontSize: 10.5, color: mutedText }}>
            {isTR ? 'Save ve hücre olaylarının JSON verilerini inceleyin' : 'Inspect JSON payloads for save & cell events'}
          </div>
        </div>
        <button
          type="button"
          onClick={onClearLogs}
          style={{ padding: '3px 8px', fontSize: 11, borderRadius: 5, border: `1px solid ${borderCol}`, backgroundColor: 'transparent', color: isDark ? '#CBD5E1' : '#475569', cursor: 'pointer' }}
        >
          {isTR ? 'Temizle' : 'Clear'}
        </button>
      </div>

      <EventLogsStream
        isDark={isDark}
        isTR={isTR}
        eventLogs={eventLogs}
        expandedLogIds={expandedLogIds}
        copiedId={copiedId}
        cardBg={cardBg}
        borderCol={borderCol}
        mutedText={mutedText}
        onToggleExpandLog={(id, next) => setExpandedLogIds((prev) => ({ ...prev, [id]: next }))}
        onCopyJson={copyJson}
      />
    </div>
  );
};
