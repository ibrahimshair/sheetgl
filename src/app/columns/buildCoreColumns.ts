import { ColumnDef } from '../../datagrid';
import {
  CITY_DROPDOWN_OPTIONS,
  COMPLIANCE_MULTI_OPTIONS,
  MANAGER_LOOKUP_OPTIONS,
  REGION_POLICIES,
  SECTOR_BENCHMARKS,
  SECTOR_DROPDOWN_OPTIONS,
  STATUS_OPTIONS,
} from '../data/studioOptions';

export type PushEventLogFn = (
  eventName: string,
  summary: string,
  status?: 'info' | 'success' | 'warning' | 'async',
  payload?: any
) => void;

export interface BuildCoreColumnsParams {
  lang: 'tr' | 'en';
  pushEventLog: PushEventLogFn;
}

export function buildCoreColumns({ lang, pushEventLog }: BuildCoreColumnsParams): ColumnDef[] {
  const isTR = lang === 'tr';

  return [
    {
      id: 'id',
      title: 'ID',
      type: 'number',
      decimalDigits: 0,
      width: 68,
      pinned: 'left',
      readonly: true,
      permission: 'readonly',
      sortable: true,
      filterable: true,
    },
    {
      id: 'code',
      title: isTR ? 'Hesap Kodu' : 'Account Code',
      type: 'text',
      width: 120,
      pinned: 'left',
      sortable: true,
      filterable: true,
      validationRules: [
        {
          type: 'required',
          message: isTR ? 'Hesap kodu zorunludur.' : 'Account code is required.',
        },
        {
          type: 'pattern',
          pattern: /^ACC-\d{6}$/,
          message: isTR
            ? 'Hesap kodu "ACC-100001" formatında olmalıdır.'
            : 'Account code must match "ACC-100001" format.',
        },
        {
          type: 'async',
          message: isTR
            ? 'Bu hesap kodu sistem tarafından rezerve edilmiştir (ACC-000000 / ACC-999999 kullanılamaz)!'
            : 'This account code is reserved by the system (ACC-000000 / ACC-999999 not allowed)!',
          validationCallback: ({ value, data: rowData, deferred }) => {
            pushEventLog(
              'validationRule (Deferred Async)',
              `Checking uniqueness & blacklist for code "${value}"...`,
              'async'
            );
            setTimeout(() => {
              const isValid = value !== 'ACC-000000' && value !== 'ACC-999999';
              pushEventLog(
                isValid ? 'validationRule (Deferred -> true)' : 'validationRule (Deferred -> false)',
                isValid
                  ? `Account code "${value}" verified for row #${rowData.id}.`
                  : `Account code "${value}" rejected by backend Deferred check!`,
                isValid ? 'success' : 'warning'
              );
              deferred.resolve(isValid);
            }, 180);
            return deferred.promise();
          },
        },
      ],
    },
    {
      id: 'company',
      title: isTR ? 'Şirket / Organizasyon' : 'Company / Organization',
      type: 'text',
      width: 220,
      pinned: 'left',
      sortable: true,
      filterable: true,
      validationRules: [
        {
          type: 'required',
          message: isTR ? 'Şirket adı boş bırakılamaz.' : 'Company name cannot be empty.',
        },
        {
          type: 'stringLength',
          min: 3,
          max: 80,
          message: isTR
            ? 'Şirket adı en az 3, en fazla 80 karakter olmalıdır.'
            : 'Company name must be between 3 and 80 characters.',
        },
      ],
    },
    {
      id: 'managerId',
      title: isTR ? 'Portföy Yöneticisi (Lookup)' : 'Account Manager (Lookup)',
      type: 'lookup',
      width: 210,
      sortable: true,
      filterable: true,
      groupable: true,
      options: MANAGER_LOOKUP_OPTIONS,
    },
    {
      id: 'metadata',
      title: isTR ? 'Meta Veri (Object / JSON)' : 'Metadata (Object / JSON)',
      type: 'object',
      width: 245,
      objectDisplayKey: 'tier',
      sortable: true,
      filterable: true,
      groupable: true,
    },
    {
      id: 'city',
      title: isTR ? 'Bölge / Şehir (Dropdown) ⚡' : 'Region / City (Dropdown) ⚡',
      type: 'dropdown',
      width: 170,
      sortable: true,
      filterable: true,
      groupable: true,
      options: CITY_DROPDOWN_OPTIONS,
      setCellValue: async (newData, newCity, currentRow) => {
        pushEventLog('setCellValue (Backend API)', `Fetching regional tax & trust policy for city "${newCity}"...`, 'async');
        await new Promise((r) => setTimeout(r, 220));
        const policy = REGION_POLICIES[String(newCity ?? '').trim().toLowerCase()] || { taxRate: 18, rating: 4 };
        const bal = Number(currentRow.balance) || 0;
        const net = Math.round(bal * (1 - policy.taxRate / 100) * 100) / 100;
        newData.taxRate = policy.taxRate;
        newData.netBalance = net;
        newData.rating = policy.rating;
        pushEventLog(
          'setCellValue (Resolved)',
          `Row #${currentRow.id} auto-updated from backend -> taxRate: ${policy.taxRate}%, netBalance: $${net.toLocaleString()}`,
          'success'
        );
      },
    },
    {
      id: 'category',
      title: isTR ? 'Sektör (Dropdown) ⚡' : 'Sector (Dropdown) ⚡',
      type: 'dropdown',
      width: 165,
      sortable: true,
      filterable: true,
      groupable: true,
      options: SECTOR_DROPDOWN_OPTIONS,
      setCellValue: async (newData, newCategory, currentRow) => {
        pushEventLog('setCellValue (Backend API)', `Fetching sector benchmark for "${newCategory}"...`, 'async');
        await new Promise((r) => setTimeout(r, 200));
        const bench = SECTOR_BENCHMARKS[String(newCategory ?? '').trim().toLowerCase()] || {
          quota: 75,
          trend: [30, 45, 50, 62, 70, 78, 85],
        };
        newData.progress = bench.quota;
        newData.sparkline = [...bench.trend];
        pushEventLog('setCellValue (Resolved)', `Row #${currentRow.id} sector benchmark applied -> progress: ${bench.quota}%`, 'success');
      },
    },
    {
      id: 'status',
      title: isTR ? 'Durum (Select) ⚡' : 'Status (Select) ⚡',
      type: 'select',
      width: 140,
      sortable: true,
      filterable: true,
      groupable: true,
      options: STATUS_OPTIONS,
      setCellValue: (newData, newStatus) => {
        if (newStatus === 'active') {
          newData.isApproved = true;
        } else if (newStatus === 'rejected') {
          newData.isApproved = false;
          newData.progress = 0;
        }
      },
    },
    {
      id: 'tags',
      title: isTR ? 'Uyumluluk (Multi-Choice)' : 'Compliance (Multi-Choice)',
      type: 'multiselect',
      width: 210,
      sortable: true,
      filterable: true,
      groupable: true,
      options: COMPLIANCE_MULTI_OPTIONS,
    },
    {
      id: 'balance',
      title: isTR ? 'Brüt Bakiye ($) ⚡' : 'Gross Balance ($) ⚡',
      type: 'currency',
      width: 150,
      currencySymbol: '$',
      decimalDigits: 2,
      sortable: true,
      filterable: true,
      summaryType: 'sum',
      validationRules: [
        { type: 'required' },
        {
          type: 'range',
          min: 0,
          max: 10000000,
          message: isTR
            ? 'Brüt bakiye $0 ile $10,000,000 arasında olmalıdır (negatif olamaz).'
            : 'Gross balance must be between $0 and $10,000,000 (cannot be negative).',
        },
        {
          type: 'async',
          validationCallback: async ({ value, data: rowData }) => {
            if (rowData.status === 'rejected' && Number(value) > 50000) {
              await new Promise((r) => setTimeout(r, 150));
              return {
                valid: false,
                message: isTR
                  ? 'Reddedilmiş (Rejected) hesaplarda bakiye $50,000 üstüne çıkarılamaz!'
                  : 'Rejected accounts cannot exceed $50,000 balance!',
              };
            }
            return true;
          },
        },
      ],
      setCellValue: (newData, newBalance, currentRow) => {
        const tax = Number(currentRow.taxRate) || 0;
        newData.netBalance = Math.round(Number(newBalance) * (1 - tax / 100) * 100) / 100;
      },
    },
    {
      id: 'taxRate',
      title: isTR ? 'Vergi (%) ⚡' : 'Tax (%) ⚡',
      type: 'progress',
      width: 110,
      sortable: true,
      filterable: true,
      summaryType: 'avg',
      validationRules: [
        {
          type: 'range',
          min: 0,
          max: 100,
          message: isTR
            ? 'Vergi oranı %0 ile %100 arasında olmalıdır.'
            : 'Tax rate must be between 0% and 100%.',
        },
      ],
      setCellValue: (newData, newTax, currentRow) => {
        const bal = Number(currentRow.balance) || 0;
        newData.netBalance = Math.round(bal * (1 - Number(newTax) / 100) * 100) / 100;
      },
    },
    {
      id: 'netBalance',
      title: isTR ? 'Net Bakiye ($)' : 'Net Balance ($)',
      type: 'currency',
      width: 150,
      currencySymbol: '$',
      decimalDigits: 2,
      readonly: true,
      permission: 'readonly',
      sortable: true,
      filterable: true,
      summaryType: 'sum',
    },
  ];
}
