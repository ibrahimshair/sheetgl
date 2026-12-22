import { ColumnGroupDef } from '../../datagrid';
import { StudioWizardState } from '../../studio/types';

export function buildStudioColumnGroups(
  wizardState: StudioWizardState,
  lang: 'tr' | 'en'
): ColumnGroupDef[] {
  if (!wizardState.enableColumnGroups) return [];
  const gm = wizardState.groupColorMap || {};
  const inherit = wizardState.inheritGroupColumnColors;
  const isTR = lang === 'tr';

  return [
    {
      id: 'identity',
      title: isTR ? 'KİMLİK & HESAP' : 'ACCOUNT IDENTITY',
      columnIds: ['id', 'code', 'company'],
      color: gm.identity || 'indigo',
      inheritColumnColors: inherit,
    },
    {
      id: 'organization',
      title: isTR ? 'ORGANİZASYON & BÖLGE' : 'ORGANIZATION & REGION',
      columnIds: ['managerId', 'metadata', 'city', 'category', 'status', 'tags'],
      color: gm.organization || 'blue',
      inheritColumnColors: inherit,
    },
    {
      id: 'financials',
      title: isTR ? 'FİNANSAL METRİKLER' : 'FINANCIAL METRICS',
      columnIds: ['balance', 'taxRate', 'netBalance', 'yoyGrowth', 'isApproved', 'isActiveSwitch'],
      color: gm.financials || 'emerald',
      inheritColumnColors: inherit,
    },
    {
      id: 'performance',
      title: isTR ? 'PERFORMANS & KPI' : 'PERFORMANCE & KPI',
      columnIds: ['rating', 'progress', 'sparkline'],
      color: gm.performance || 'violet',
      inheritColumnColors: inherit,
    },
    {
      id: 'timeline',
      title: isTR ? 'ZAMAN & DENETİM' : 'TIMELINE & AUDIT',
      columnIds: ['date', 'lastAuditAt', 'cutoffTime'],
      color: gm.timeline || 'amber',
      inheritColumnColors: inherit,
    },
    {
      id: 'contact',
      title: isTR ? 'İLETİŞİM & AKSİYON' : 'CONTACT & ACTIONS',
      columnIds: ['email', 'website', 'phone', 'tagColor', 'actions', 'exportMenu'],
      color: gm.contact || 'cyan',
      inheritColumnColors: inherit,
    },
  ];
}

export interface BatchChangesInput {
  inserted?: any[];
  updated?: Array<{ key: any; values: any; oldValues?: any }>;
  deleted?: any[];
  deletedRowsData?: any[];
}

export function buildBatchCommitPayload(changes: BatchChangesInput, committed: boolean) {
  const insertedCount = changes.inserted?.length || 0;
  const updatedCount = changes.updated?.length || 0;
  const deletedCount = changes.deleted?.length || 0;
  const total = insertedCount + updatedCount + deletedCount;
  const nowIso = new Date().toISOString();

  return {
    endpoint: 'POST /api/v1/sheetgl/batch-commit',
    ...(committed
      ? { status: '200 OK (Committed)', committedAt: nowIso }
      : { timestamp: nowIso }),
    summary: {
      totalOperations: total,
      insertedCount,
      updatedCount,
      deletedCount,
    },
    payload: {
      inserted: (changes.inserted || []).slice(0, 100),
      updated: (changes.updated || []).slice(0, 100).map((u) => ({
        key: u.key,
        values: u.values,
        oldValues: u.oldValues,
      })),
      deleted: (changes.deleted || []).slice(0, 200),
      deletedRowsSnapshot: (changes.deletedRowsData || []).slice(0, 40),
      ...(total > 200
        ? {
            _truncatedPreview: `Showing sample slice of ${total.toLocaleString()} total operations for fast UI rendering`,
          }
        : {}),
    },
  };
}
