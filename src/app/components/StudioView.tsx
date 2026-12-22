import React from 'react';
import {
  SheetGL,
  ColumnDef,
  ColumnGroupDef,
  GridApi,
  GridEventLogEntry,
} from '../../datagrid';
import { StudioWizardState, StudioWizardTab } from '../../studio/types';
import { StudioWizardDrawer } from '../../studio/StudioWizardDrawer';
import { CustomColumnDefinitionMeta } from '../../studio/CustomColumnBuilder';
import { buildBatchCommitPayload } from '../columns/studioColumnGroups';
import { PushEventLogFn } from '../columns/buildCoreColumns';

export interface StudioViewProps {
  gridRef: React.RefObject<GridApi | null>;
  isDark: boolean;
  isTR: boolean;
  lang: 'tr' | 'en';
  studioData: Record<string, any>[];
  activeStudioColumns: ColumnDef[];
  allStudioColumns: ColumnDef[];
  studioColumnGroups: ColumnGroupDef[];
  wizardOpen: boolean;
  wizardTab: StudioWizardTab;
  wizardState: StudioWizardState;
  customColumns: CustomColumnDefinitionMeta[];
  selectedRowKeys: (string | number)[];
  eventLogs: GridEventLogEntry[];
  lastSavePayload: any;
  onSetIsDark: (isDark: boolean) => void;
  onSetLang: (lang: 'tr' | 'en') => void;
  onSetWizardOpen: (open: boolean) => void;
  onSetWizardTab: (tab: StudioWizardTab) => void;
  onSetWizardState: React.Dispatch<React.SetStateAction<StudioWizardState>>;
  onSetSelectedRowKeys: (keys: (string | number)[]) => void;
  onSetLastSavePayload: (payload: any) => void;
  onAddCustomColumn: (meta: CustomColumnDefinitionMeta) => void;
  onRemoveCustomColumn: (colId: string) => void;
  onClearLogs: () => void;
  pushEventLog: PushEventLogFn;
}

export const StudioView: React.FC<StudioViewProps> = ({
  gridRef,
  isDark,
  isTR,
  lang,
  studioData,
  activeStudioColumns,
  allStudioColumns,
  studioColumnGroups,
  wizardOpen,
  wizardTab,
  wizardState,
  customColumns,
  selectedRowKeys,
  eventLogs,
  lastSavePayload,
  onSetIsDark,
  onSetLang,
  onSetWizardOpen,
  onSetWizardTab,
  onSetWizardState,
  onSetSelectedRowKeys,
  onSetLastSavePayload,
  onAddCustomColumn,
  onRemoveCustomColumn,
  onClearLogs,
  pushEventLog,
}) => {
  return (
    <>
      <div style={{ flex: 1, height: '100%', overflow: 'hidden' }}>
        <SheetGL
          ref={gridRef}
          key={`studio-${wizardState.rowCount}-${wizardState.datasetFillMode}`}
          dataSource={studioData}
          columns={activeStudioColumns}
          columnGroups={studioColumnGroups}
          theme={isDark ? 'apple-dark' : 'apple-light'}
          onThemeChange={(nextTheme) => onSetIsDark(nextTheme.includes('dark'))}
          locale={lang}
          onLocaleChange={onSetLang}
          batchEditMode={wizardState.batchEditMode}
          selectionMode={wizardState.selectionMode}
          onSelectionModeChange={(nextMode) =>
            onSetWizardState((prev) => ({ ...prev, selectionMode: nextMode }))
          }
          selectedRowKeys={selectedRowKeys}
          onSelectionChanged={onSetSelectedRowKeys}
          toolbar={wizardState.toolbarConfig}
          showFormulaBar={wizardState.showFormulaBar}
          summaryRow={wizardState.showSummaryRow}
          onEditingStart={(e) => {
            if (wizardState.lockRejectedRows && e.row.status === 'rejected' && e.column.id !== 'status') {
              e.cancel = true;
              pushEventLog('onEditingStart (Canceled)', `Row #${e.rowKey} is Cancelled -> editing "${e.column.title}" blocked!`, 'warning');
            } else {
              pushEventLog('onEditingStart', `Editing started on Row #${e.rowKey} [${e.column.id}]`, 'info');
            }
          }}
          onCellValueChanging={(e) => {
            if (e.column.id === 'balance' && Number(e.newValue) < 0) {
              e.cancel = true;
              e.errorMessage = isTR ? 'Brüt bakiye negatif olamaz!' : 'Gross balance cannot be negative!';
              pushEventLog('onCellValueChanging (Rejected)', `Negative balance (${e.newValue}) rejected on Row #${e.rowKey}`, 'warning');
            }
          }}
          onCellValueChanged={(e) =>
            pushEventLog('onCellValueChanged', `Row #${e.rowKey} [${e.column.id}]: "${e.oldValue}" → "${e.newValue}"`, 'success', {
              rowKey: e.rowKey,
              columnId: e.column.id,
              oldValue: e.oldValue,
              newValue: e.newValue,
            })
          }
          onRowInserted={(e) =>
            pushEventLog('onRowInserted', `New row created with ID #${e.key}`, 'success', { key: e.key, data: e.data })
          }
          onRowRemoved={(e) =>
            pushEventLog('onRowRemoved', `Row #${e.key} removed`, 'warning', { key: e.key, deletedRowData: e.data })
          }
          onSaving={(e) => {
            const batchPayload = buildBatchCommitPayload(e.changes, false);
            onSetLastSavePayload(batchPayload);
            pushEventLog('onSaving (Batch Request)', `Sending batch JSON payload (${batchPayload.summary.totalOperations.toLocaleString()} changes) to backend...`, 'async', batchPayload);
          }}
          onSaved={(e) => {
            const committedPayload = buildBatchCommitPayload(e.changes, true);
            onSetLastSavePayload(committedPayload);
            if (wizardOpen) onSetWizardTab('diagnostics');
            pushEventLog(
              'onSaved (Batch Committed)',
              `Committed ${committedPayload.summary.insertedCount.toLocaleString()} inserted, ${committedPayload.summary.updatedCount.toLocaleString()} updated, ${committedPayload.summary.deletedCount.toLocaleString()} deleted`,
              'success',
              committedPayload
            );
          }}
        />
      </div>

      <StudioWizardDrawer
        open={wizardOpen}
        activeTab={wizardTab}
        onTabChange={onSetWizardTab}
        onClose={() => onSetWizardOpen(false)}
        isDark={isDark}
        isTR={isTR}
        state={wizardState}
        onChange={onSetWizardState}
        allColumns={allStudioColumns}
        customColumns={customColumns}
        onAddCustomColumn={onAddCustomColumn}
        onRemoveCustomColumn={onRemoveCustomColumn}
        selectedRowCount={selectedRowKeys.length}
        eventLogs={eventLogs}
        lastSavePayload={lastSavePayload}
        onClearLogs={onClearLogs}
      />
    </>
  );
};
