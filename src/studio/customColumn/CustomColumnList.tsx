import React from 'react';
import { ColumnDef } from '../../datagrid';

export interface CustomColumnListItem {
  columnDef: ColumnDef;
}

export interface CustomColumnListProps {
  isTR: boolean;
  inputBg: string;
  subtleBorder: string;
  mutedText: string;
  customColumns: CustomColumnListItem[];
  onRemoveCustomColumn: (colId: string) => void;
}

export const CustomColumnList: React.FC<CustomColumnListProps> = ({
  isTR,
  inputBg,
  subtleBorder,
  mutedText,
  customColumns,
  onRemoveCustomColumn,
}) => {
  if (customColumns.length === 0) return null;

  return (
    <div
      style={{
        marginTop: 4,
        paddingTop: 8,
        borderTop: `1px solid ${subtleBorder}`,
        display: 'flex',
        flexDirection: 'column',
        gap: 5,
      }}
    >
      <div style={{ fontSize: 10.5, fontWeight: 700, color: mutedText }}>
        {isTR
          ? `Eklenen Özel Sütunlar (${customColumns.length}):`
          : `Added Custom Columns (${customColumns.length}):`}
      </div>
      {customColumns.map(({ columnDef }) => (
        <div
          key={columnDef.id}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '5px 8px',
            borderRadius: 6,
            backgroundColor: inputBg,
            border: `1px solid ${subtleBorder}`,
            fontSize: 11.5,
          }}
        >
          <div>
            <strong>{columnDef.title}</strong>{' '}
            <span style={{ fontSize: 10, color: mutedText, fontFamily: 'monospace' }}>
              ({columnDef.id} • {columnDef.type})
            </span>
          </div>
          <button
            type="button"
            onClick={() => onRemoveCustomColumn(columnDef.id)}
            style={{
              border: 'none',
              background: 'rgba(239, 68, 68, 0.14)',
              color: '#F87171',
              borderRadius: 5,
              padding: '2px 7px',
              fontSize: 10.5,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {isTR ? 'Kaldır' : 'Remove'}
          </button>
        </div>
      ))}
    </div>
  );
};
