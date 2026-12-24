import { ColumnColorPreset, ColumnDef, ColumnType, SelectOption } from '../../datagrid';

export const ALL_COLUMN_TYPES: { type: ColumnType; labelTR: string; labelEN: string }[] = [
  { type: 'text', labelTR: 'Metin (Text)', labelEN: 'Text' },
  { type: 'number', labelTR: 'Sayı (Number)', labelEN: 'Number' },
  { type: 'currency', labelTR: 'Para Birimi (Currency)', labelEN: 'Currency ($/₺/€)' },
  { type: 'percent', labelTR: 'Yüzde (Percent %)', labelEN: 'Percent (%)' },
  { type: 'boolean', labelTR: 'Mantıksal (Boolean Checkbox)', labelEN: 'Boolean (Checkbox)' },
  { type: 'select', labelTR: 'Rozet Seçim (Select Badge)', labelEN: 'Select (Colored Badge)' },
  { type: 'dropdown', labelTR: 'Açılır Liste (Dropdown)', labelEN: 'Dropdown List' },
  { type: 'multiselect', labelTR: 'Çoklu Etiket (Multi-Select)', labelEN: 'Multi-Select Tags' },
  { type: 'lookup', labelTR: 'Katalog Arama (Lookup)', labelEN: 'Lookup (Subtitle)' },
  { type: 'progress', labelTR: 'İlerleme Çubuğu (Progress)', labelEN: 'Progress Bar (0-100)' },
  { type: 'rating', labelTR: 'Yıldız Derece (Rating 1-5)', labelEN: 'Star Rating (1-5)' },
  { type: 'date', labelTR: 'Tarih (Date)', labelEN: 'Date (YYYY-MM-DD)' },
  { type: 'datetime', labelTR: 'Tarih & Saat (DateTime)', labelEN: 'DateTime' },
  { type: 'time', labelTR: 'Saat (Time HH:mm)', labelEN: 'Time (HH:mm)' },
  { type: 'email', labelTR: 'E-Posta (Email)', labelEN: 'Email Address' },
  { type: 'url', labelTR: 'Web Bağlantısı (URL)', labelEN: 'Website URL' },
  { type: 'phone', labelTR: 'Telefon (Phone)', labelEN: 'Phone Number' },
  { type: 'color', labelTR: 'Renk Seçici (Color Hex)', labelEN: 'Color Picker' },
  { type: 'sparkline', labelTR: 'Mini Grafik (Sparkline)', labelEN: 'Sparkline Trend' },
  { type: 'object', labelTR: 'JSON Nesne (Object)', labelEN: 'JSON Object' },
  { type: 'action', labelTR: 'Aksiyon Butonu (Action)', labelEN: 'Action Button' },
];

export const BADGE_PALETTES = [
  { bg: '#DCFCE7', fg: '#166534', darkBg: 'rgba(48, 209, 88, 0.18)', darkFg: '#4ADE80' },
  { bg: '#DBEAFE', fg: '#1E40AF', darkBg: 'rgba(59, 130, 246, 0.2)', darkFg: '#60A5FA' },
  { bg: '#FEF3C7', fg: '#92400E', darkBg: 'rgba(245, 158, 11, 0.2)', darkFg: '#FBBF24' },
  { bg: '#FEE2E2', fg: '#991B1B', darkBg: 'rgba(239, 68, 68, 0.2)', darkFg: '#F87171' },
  { bg: '#F3E8FF', fg: '#6B21A8', darkBg: 'rgba(168, 85, 247, 0.2)', darkFg: '#C084FC' },
];

export function slugifyColumnId(raw: string, existingIds: string[]): string {
  const baseSlug =
    raw
      .toLowerCase()
      .replace(/ğ/g, 'g')
      .replace(/ü/g, 'u')
      .replace(/ş/g, 's')
      .replace(/ı/g, 'i')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c')
      .replace(/[^a-z0-9_]+/g, '_')
      .replace(/^_+|_+$/g, '') || 'custom_col';

  let finalId = baseSlug;
  let counter = 2;
  while (existingIds.includes(finalId)) {
    finalId = `${baseSlug}_${counter++}`;
  }
  return finalId;
}

export interface BuildCustomColumnInput {
  title: string;
  customId: string;
  type: ColumnType;
  width: number;
  pinned: 'none' | 'left' | 'right';
  headerGroup: string;
  colorPreset: ColumnColorPreset | '';
  currencySymbol: string;
  optionsRaw: string;
  isRequired: boolean;
  isReadonly: boolean;
  isTR: boolean;
  existingColumnIds: string[];
}

export function buildCustomColumnDef(input: BuildCustomColumnInput): ColumnDef {
  const cleanTitle = input.title.trim() || (input.isTR ? 'Özel Sütun' : 'Custom Column');
  const finalId = slugifyColumnId(input.customId.trim() || cleanTitle, input.existingColumnIds);
  const needsOptions =
    input.type === 'select' ||
    input.type === 'dropdown' ||
    input.type === 'multiselect' ||
    input.type === 'lookup';

  let parsedOptions: SelectOption[] | undefined;
  if (needsOptions) {
    const parts = input.optionsRaw.split(',').map((s) => s.trim()).filter(Boolean);
    const list = parts.length > 0 ? parts : ['Option A', 'Option B', 'Option C'];
    parsedOptions = list.map((item, idx) => ({
      value: item,
      label: item,
      subtitle: input.type === 'lookup' ? `Code #${idx + 1}` : undefined,
      ...BADGE_PALETTES[idx % BADGE_PALETTES.length],
    }));
  }

  return {
    id: finalId,
    title: cleanTitle,
    type: input.type,
    width: Math.max(70, Math.min(360, Number(input.width) || 150)),
    pinned: input.pinned === 'none' ? undefined : input.pinned,
    groupId: input.headerGroup || undefined,
    color: input.colorPreset || undefined,
    sortable: true,
    filterable: true,
    groupable: true,
    readonly: input.isReadonly,
    permission: input.isReadonly ? 'readonly' : 'write',
    options: parsedOptions,
    currencySymbol: input.type === 'currency' ? input.currencySymbol || '$' : undefined,
    decimalDigits:
      input.type === 'currency' || input.type === 'percent' ? 2 : input.type === 'number' ? 0 : undefined,
    summaryType:
      input.type === 'currency' || input.type === 'number'
        ? 'sum'
        : input.type === 'percent' || input.type === 'progress' || input.type === 'rating'
        ? 'avg'
        : undefined,
    objectDisplayKey: input.type === 'object' ? 'departman' : undefined,
    buttonText: input.type === 'action' ? (input.isTR ? 'Çalıştır' : 'Trigger') : undefined,
    validationRules: input.isRequired
      ? [{ type: 'required', message: input.isTR ? `${cleanTitle} alanı zorunludur.` : `${cleanTitle} is required.` }]
      : undefined,
  };
}

export function generateCustomColumnSampleValue(col: ColumnDef, rowIndex: number): unknown {
  const opts = col.options && col.options.length > 0 ? col.options : undefined;
  switch (col.type) {
    case 'text':
      return `Özel Not #${rowIndex}`;
    case 'number':
      return (rowIndex * 17) % 500;
    case 'currency':
      return Math.round(((rowIndex * 345.6) % 25000) * 100) / 100;
    case 'percent':
      return Math.round(Math.sin(rowIndex) * 350) / 10;
    case 'boolean':
      return rowIndex % 2 === 0;
    case 'select':
    case 'dropdown':
    case 'lookup':
      return opts ? opts[rowIndex % opts.length].value : `Seçenek ${(rowIndex % 3) + 1}`;
    case 'multiselect':
      if (opts && opts.length >= 2) {
        return [opts[rowIndex % opts.length].value, opts[(rowIndex + 1) % opts.length].value];
      }
      return ['Etiket-A', 'Etiket-B'];
    case 'progress':
      return (rowIndex * 13) % 101;
    case 'rating':
      return (rowIndex % 5) + 1;
    case 'date':
      return `2025-0${(rowIndex % 9) + 1}-${String((rowIndex % 27) + 1).padStart(2, '0')}`;
    case 'datetime':
      return `2025-0${(rowIndex % 9) + 1}-${String((rowIndex % 27) + 1).padStart(2, '0')} 14:30`;
    case 'time':
      return `${String(9 + (rowIndex % 9)).padStart(2, '0')}:15`;
    case 'email':
      return `contact${rowIndex}@custom-domain.io`;
    case 'url':
      return `https://portal.sheetgl.io/item/${rowIndex}`;
    case 'phone':
      return `+90 (532) ${100 + (rowIndex % 899)}-${1000 + (rowIndex % 8999)}`;
    case 'color':
      return ['#38BDF8', '#8B5CF6', '#10B981', '#F59E0B', '#EC4899'][rowIndex % 5];
    case 'sparkline':
      return [15, 35, 28, 60, 45, 80, 92].map((v) => (v + rowIndex * 7) % 100);
    case 'object':
      return { departman: 'AR-GE', seviye: `L${(rowIndex % 4) + 1}`, kod: `CST-${rowIndex}` };
    case 'action':
      return undefined;
    default:
      return `Değer ${rowIndex}`;
  }
}
