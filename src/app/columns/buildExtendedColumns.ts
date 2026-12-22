import React from 'react';
import { ColumnDef, GridApi } from '../../datagrid';
import { PushEventLogFn } from './buildCoreColumns';

export interface BuildExtendedColumnsParams {
  lang: 'tr' | 'en';
  pushEventLog: PushEventLogFn;
  gridRef: React.RefObject<GridApi | null>;
  onInspectRecord: (row: Record<string, any>) => void;
}

export function buildExtendedColumns({
  lang,
  pushEventLog,
  gridRef,
  onInspectRecord,
}: BuildExtendedColumnsParams): ColumnDef[] {
  const isTR = lang === 'tr';

  return [
    {
      id: 'yoyGrowth',
      title: isTR ? 'Yıllık Büyüme (Percent)' : 'YoY Growth (Percent)',
      type: 'percent',
      width: 150,
      decimalDigits: 1,
      showVarianceSign: true,
      sortable: true,
      filterable: true,
      summaryType: 'avg',
    },
    {
      id: 'isApproved',
      title: isTR ? 'Onaylı' : 'Approved',
      type: 'boolean',
      width: 90,
      sortable: true,
      filterable: true,
    },
    {
      id: 'isActiveSwitch',
      title: isTR ? 'Aktif' : 'Active',
      type: 'switch',
      width: 95,
      sortable: true,
      filterable: true,
    },
    {
      id: 'rating',
      title: isTR ? 'Güven Skoru' : 'Trust Score',
      type: 'rating',
      width: 125,
      sortable: true,
      filterable: true,
      summaryType: 'avg',
    },
    {
      id: 'progress',
      title: isTR ? 'Hedef Kota' : 'Target Quota',
      type: 'progress',
      width: 125,
      sortable: true,
      filterable: true,
      summaryType: 'avg',
    },
    {
      id: 'date',
      title: isTR ? 'Kayıt Tarihi (Date)' : 'Registered (Date)',
      type: 'date',
      width: 140,
      sortable: true,
      filterable: true,
    },
    {
      id: 'lastAuditAt',
      title: isTR ? 'Son Denetim (DateTime)' : 'Last Audit (DateTime)',
      type: 'datetime',
      width: 175,
      sortable: true,
      filterable: true,
    },
    {
      id: 'cutoffTime',
      title: isTR ? 'Kesim Saati (Time)' : 'Cut-off (Time)',
      type: 'time',
      width: 130,
      sortable: true,
      filterable: true,
    },
    {
      id: 'email',
      title: isTR ? 'E-Posta (Email)' : 'Contact (Email)',
      type: 'email',
      width: 185,
      sortable: true,
      filterable: true,
      validationRules: [
        { type: 'required' },
        {
          type: 'email',
          message: isTR
            ? 'Lütfen geçerli bir kurumsal e-posta adresi girin.'
            : 'Please enter a valid corporate email address.',
        },
      ],
    },
    {
      id: 'website',
      title: isTR ? 'Web Sitesi (URL)' : 'Website (URL)',
      type: 'url',
      width: 165,
      sortable: true,
      filterable: true,
      validationRules: [
        {
          type: 'url',
          message: isTR
            ? 'Web sitesi http:// veya https:// ile başlamalıdır.'
            : 'Website URL must start with http:// or https://.',
        },
      ],
    },
    {
      id: 'phone',
      title: isTR ? 'Telefon (Phone)' : 'Phone',
      type: 'phone',
      width: 155,
      sortable: true,
      filterable: true,
    },
    {
      id: 'tagColor',
      title: isTR ? 'Etiket Rengi (Color)' : 'Label Color (Color)',
      type: 'color',
      width: 135,
      sortable: true,
      filterable: true,
    },
    {
      id: 'sparkline',
      title: isTR ? '7 Günlük Trend' : '7-Day Trend',
      type: 'sparkline',
      width: 135,
      sparklineColor: '#38BDF8',
    },
    {
      id: 'actions',
      title: isTR ? 'Detay' : 'Actions',
      type: 'action',
      width: 95,
      buttonText: isTR ? 'İncele' : 'Inspect',
      onActionClick: (row) => onInspectRecord(row),
    },
    {
      id: 'exportMenu',
      title: isTR ? 'Hızlı İşlemler' : 'Quick Actions',
      type: 'dropdownbutton',
      width: 155,
      buttonIcon: 'tune',
      buttonText: isTR ? 'İşlem Seç' : 'Actions',
      actionMenuItems: (row) => [
        {
          id: 'view',
          label: isTR ? 'Detayları Görüntüle' : 'View Details',
          icon: 'visibility',
          onClick: (r) => {
            onInspectRecord(r);
            gridRef.current?.showToast?.(
              isTR ? `${r.company} detayı açıldı` : `Opened details for ${r.company}`,
              'info'
            );
            pushEventLog('onDropdownItemClick', `View details (${r.company})`, 'info');
          },
        },
        {
          id: 'pdf',
          label: isTR ? 'PDF Rapor İndir' : 'Export as PDF',
          icon: 'download',
          onClick: (r) => {
            gridRef.current?.showToast?.(
              isTR ? `${r.company} PDF raporu hazırlanıyor...` : `Exporting ${r.company} as PDF...`,
              'success'
            );
            pushEventLog('onDropdownItemClick', `Export PDF (${r.company})`, 'success');
          },
        },
        {
          id: 'excel',
          label: isTR ? "Excel'e Aktar (XLSX)" : 'Export to Excel (XLSX)',
          icon: 'table_view',
          onClick: (r) => {
            gridRef.current?.showToast?.(
              isTR ? `${r.company} Excel dosyası indirildi` : `Exported ${r.company} to Excel`,
              'success'
            );
            pushEventLog('onDropdownItemClick', `Export Excel (${r.company})`, 'success');
          },
        },
        { divider: true },
        {
          id: 'copy',
          label: isTR ? 'Hesap Kodunu Kopyala' : 'Copy Account Code',
          icon: 'content_copy',
          onClick: (r) => {
            gridRef.current?.showToast?.(
              isTR ? `Kopyalandı: ${r.code}` : `Copied: ${r.code}`,
              'info'
            );
            pushEventLog('onDropdownItemClick', `Copy code (${r.code})`, 'info');
          },
        },
        {
          id: 'archive',
          label: isTR ? 'Kaydı Arşivle' : 'Archive Record',
          icon: 'delete',
          danger: true,
          onClick: (r) => {
            gridRef.current?.showToast?.(
              isTR ? `${r.company} arşivlendi` : `Archived ${r.company}`,
              'warning'
            );
            pushEventLog('onDropdownItemClick', `Archive record (${r.company})`, 'warning');
          },
        },
      ],
    },
  ];
}
