import React from 'react';

export interface RecordInspectorModalProps {
  record: Record<string, any>;
  isDark: boolean;
  isTR: boolean;
  isMobile: boolean;
  onClose: () => void;
}

export const RecordInspectorModal: React.FC<RecordInspectorModalProps> = ({
  record,
  isDark,
  isTR,
  isMobile,
  onClose,
}) => {
  return (
    <div
      onMouseDown={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0,0,0,0.55)',
        backdropFilter: 'blur(4px)',
        zIndex: 400,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        onMouseDown={(e) => e.stopPropagation()}
        style={{
          width: 'min(420px, calc(100vw - 24px))',
          maxHeight: '86vh',
          overflowY: 'auto',
          padding: isMobile ? 16 : 22,
          borderRadius: 14,
          backgroundColor: isDark ? '#111827' : '#FFFFFF',
          color: isDark ? '#F9FAFB' : '#0F172A',
          border: `1px solid ${isDark ? '#1F2937' : '#E2E8F0'}`,
          boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 14,
            paddingBottom: 10,
            borderBottom: `1px solid ${isDark ? '#1F2937' : '#E2E8F0'}`,
          }}
        >
          <span style={{ fontWeight: 800, fontSize: 15 }}>
            📋 {isTR ? 'Kayıt Detayı' : 'Record Inspector'} (#{record.id})
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Record Inspector"
            style={{
              border: 'none',
              background: 'transparent',
              color: '#94A3B8',
              cursor: 'pointer',
              fontSize: 16,
            }}
          >
            ✕
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', rowGap: 8, fontSize: 13 }}>
          <span style={{ color: '#94A3B8' }}>Code:</span>
          <strong>{record.code}</strong>
          <span style={{ color: '#94A3B8' }}>Company:</span>
          <strong>{record.company}</strong>
          <span style={{ color: '#94A3B8' }}>City:</span>
          <strong>{record.city}</strong>
          <span style={{ color: '#94A3B8' }}>Sector:</span>
          <strong>{record.category}</strong>
          <span style={{ color: '#94A3B8' }}>Status (Select):</span>
          <strong>{record.status}</strong>
          <span style={{ color: '#94A3B8' }}>Compliance (Multi):</span>
          <strong>{Array.isArray(record.tags) ? record.tags.join(', ') : record.tags}</strong>
          <span style={{ color: '#94A3B8' }}>Gross Balance:</span>
          <strong>${Number(record.balance).toLocaleString()}</strong>
          <span style={{ color: '#94A3B8' }}>Tax Rate:</span>
          <strong>{record.taxRate}%</strong>
          <span style={{ color: '#94A3B8' }}>Net Balance:</span>
          <strong style={{ color: '#10B981' }}>${Number(record.netBalance).toLocaleString()}</strong>
          <span style={{ color: '#94A3B8' }}>Date:</span>
          <strong>{record.date}</strong>
          <span style={{ color: '#94A3B8' }}>Last Audit (DateTime):</span>
          <strong>{record.lastAuditAt}</strong>
          <span style={{ color: '#94A3B8' }}>Cut-off (Time):</span>
          <strong>{record.cutoffTime}</strong>
        </div>
      </div>
    </div>
  );
};
