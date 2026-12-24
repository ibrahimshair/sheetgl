import React from 'react';
import { GridEventLogEntry } from '../../datagrid';

export interface EventLogsStreamProps {
  isDark: boolean;
  isTR: boolean;
  eventLogs: GridEventLogEntry[];
  expandedLogIds: Record<string, boolean>;
  copiedId: string | null;
  cardBg: string;
  borderCol: string;
  mutedText: string;
  onToggleExpandLog: (id: string, nextExpanded: boolean) => void;
  onCopyJson: (id: string, data: unknown) => void;
}

export const EventLogsStream: React.FC<EventLogsStreamProps> = ({
  isDark,
  isTR,
  eventLogs,
  expandedLogIds,
  copiedId,
  cardBg,
  borderCol,
  mutedText,
  onToggleExpandLog,
  onCopyJson,
}) => {
  return (
    <div
      style={{
        flex: 1,
        minHeight: 160,
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        fontFamily: 'monospace',
        fontSize: 11,
        paddingRight: 2,
      }}
    >
      {eventLogs.length === 0 ? (
        <div style={{ padding: 20, textAlign: 'center', color: mutedText, fontSize: 11.5 }}>
          {isTR ? 'Henüz kayıtlı olay yok.' : 'No events logged yet.'}
        </div>
      ) : (
        eventLogs.map((log) => {
          const color =
            log.status === 'success'
              ? '#10B981'
              : log.status === 'warning'
              ? '#F59E0B'
              : log.status === 'async'
              ? '#38BDF8'
              : '#94A3B8';
          const isSaveEvent =
            log.eventName.includes('onSaving') || log.eventName.includes('onSaved');
          const isExpanded = expandedLogIds[log.id] ?? isSaveEvent;

          return (
            <div
              key={log.id}
              style={{
                padding: '8px 10px',
                borderRadius: 7,
                backgroundColor: cardBg,
                borderLeft: `3px solid ${color}`,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3, fontWeight: 700, color }}>
                <span>{log.eventName}</span>
                <span style={{ opacity: 0.7, fontSize: 10 }}>{log.timestamp}</span>
              </div>
              <div style={{ color: isDark ? '#E2E8F0' : '#1E293B', lineHeight: 1.35 }}>
                {log.summary}
              </div>

              {log.payload !== undefined && (
                <div style={{ marginTop: 6 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <button
                      type="button"
                      onClick={() => onToggleExpandLog(log.id, !isExpanded)}
                      style={{
                        padding: '2px 7px',
                        borderRadius: 4,
                        border: `1px solid ${borderCol}`,
                        backgroundColor: isDark ? '#0F172A' : '#FFFFFF',
                        color: '#A855F7',
                        fontSize: 10,
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      {isExpanded
                        ? isTR
                          ? '▼ JSON Payload Gizle'
                          : '▼ Hide JSON Payload'
                        : isTR
                        ? '▶ { } JSON Payload Göster'
                        : '▶ { } View JSON Payload'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onCopyJson(log.id, log.payload)}
                      style={{
                        padding: '2px 7px',
                        borderRadius: 4,
                        border: `1px solid ${borderCol}`,
                        backgroundColor: 'transparent',
                        color: mutedText,
                        fontSize: 10,
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      {copiedId === log.id ? (isTR ? '✓ Kopyalandı' : '✓ Copied') : isTR ? 'Kopyala' : 'Copy'}
                    </button>
                  </div>
                  {isExpanded && (
                    <pre
                      style={{
                        marginTop: 6,
                        marginBottom: 0,
                        padding: 8,
                        borderRadius: 6,
                        backgroundColor: '#090D16',
                        color: '#E2E8F0',
                        border: '1px solid rgba(148, 163, 184, 0.2)',
                        fontSize: 10,
                        lineHeight: 1.4,
                        overflowX: 'auto',
                        maxHeight: 170,
                      }}
                    >
                      {JSON.stringify(log.payload, null, 2)}
                    </pre>
                  )}
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
};
