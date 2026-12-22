export const STATUS_OPTIONS = [
  {
    value: 'active',
    label: 'Active',
    bg: '#DCFCE7',
    fg: '#166534',
    darkBg: 'rgba(48, 209, 88, 0.16)',
    darkFg: '#30D158',
  },
  {
    value: 'pending',
    label: 'Pending',
    bg: '#FEF3C7',
    fg: '#92400E',
    darkBg: 'rgba(255, 159, 10, 0.16)',
    darkFg: '#FF9F0A',
  },
  {
    value: 'review',
    label: 'In Review',
    bg: '#E0F2FE',
    fg: '#075985',
    darkBg: 'rgba(10, 132, 255, 0.16)',
    darkFg: '#64D2FF',
  },
  {
    value: 'rejected',
    label: 'Cancelled',
    bg: '#FEE2E2',
    fg: '#991B1B',
    darkBg: 'rgba(255, 69, 58, 0.16)',
    darkFg: '#FF453A',
  },
];

export const CITY_DROPDOWN_OPTIONS = [
  { value: 'New York', label: 'New York (US)', fg: '#0284C7', darkFg: '#38BDF8' },
  { value: 'San Francisco', label: 'San Francisco (US)', fg: '#0284C7', darkFg: '#38BDF8' },
  { value: 'London', label: 'London (UK)', fg: '#4F46E5', darkFg: '#818CF8' },
  { value: 'Berlin', label: 'Berlin (DE)', fg: '#D97706', darkFg: '#FBBF24' },
  { value: 'Tokyo', label: 'Tokyo (JP)', fg: '#E11D48', darkFg: '#FB7185' },
  { value: 'Singapore', label: 'Singapore (SG)', fg: '#059669', darkFg: '#34D399' },
  { value: 'Sydney', label: 'Sydney (AU)', fg: '#0D9488', darkFg: '#2DD4BF' },
  { value: 'Toronto', label: 'Toronto (CA)', fg: '#7C3AED', darkFg: '#A78BFA' },
  { value: 'Istanbul', label: 'Istanbul (TR)', fg: '#DC2626', darkFg: '#F87171' },
];

export const SECTOR_DROPDOWN_OPTIONS = [
  { value: 'Enterprise SaaS', label: 'Enterprise SaaS', fg: '#2563EB', darkFg: '#60A5FA' },
  { value: 'Aerospace', label: 'Aerospace', fg: '#4F46E5', darkFg: '#818CF8' },
  { value: 'FinTech', label: 'FinTech', fg: '#059669', darkFg: '#34D399' },
  { value: 'Biotechnology', label: 'Biotechnology', fg: '#D97706', darkFg: '#FBBF24' },
  { value: 'Logistics', label: 'Logistics', fg: '#0284C7', darkFg: '#38BDF8' },
  { value: 'Robotics', label: 'Robotics', fg: '#7C3AED', darkFg: '#C084FC' },
  { value: 'Clean Energy', label: 'Clean Energy', fg: '#16A34A', darkFg: '#4ADE80' },
];

export const COMPLIANCE_MULTI_OPTIONS = [
  {
    value: 'SOC2',
    label: 'SOC2',
    bg: '#E0E7FF',
    fg: '#3730A3',
    darkBg: 'rgba(99, 102, 241, 0.2)',
    darkFg: '#A5B4FC',
  },
  {
    value: 'GDPR',
    label: 'GDPR',
    bg: '#DBEAFE',
    fg: '#1E40AF',
    darkBg: 'rgba(59, 130, 246, 0.2)',
    darkFg: '#93C5FD',
  },
  {
    value: 'ISO27001',
    label: 'ISO-27001',
    bg: '#DCFCE7',
    fg: '#166534',
    darkBg: 'rgba(34, 197, 94, 0.2)',
    darkFg: '#86EFAC',
  },
  {
    value: 'HIPAA',
    label: 'HIPAA',
    bg: '#FCE7F3',
    fg: '#9D174D',
    darkBg: 'rgba(236, 72, 153, 0.2)',
    darkFg: '#F9A8D4',
  },
  {
    value: 'PCIDSS',
    label: 'PCI-DSS',
    bg: '#FEF3C7',
    fg: '#92400E',
    darkBg: 'rgba(245, 158, 11, 0.2)',
    darkFg: '#FCD34D',
  },
  {
    value: 'AISAFE',
    label: 'AI-Safe',
    bg: '#F3E8FF',
    fg: '#6B21A8',
    darkBg: 'rgba(168, 85, 247, 0.2)',
    darkFg: '#D8B4FE',
  },
];

export const MANAGER_LOOKUP_OPTIONS = [
  {
    value: 'MGR-01',
    label: 'Elena Rostova',
    subtitle: 'VP of Global Finance',
    bg: '#EDE9FE',
    fg: '#5B21B6',
    darkBg: 'rgba(139, 92, 246, 0.25)',
    darkFg: '#C4B5FD',
  },
  {
    value: 'MGR-02',
    label: 'Marcus Vance',
    subtitle: 'Head of Enterprise Ops',
    bg: '#DBEAFE',
    fg: '#1E40AF',
    darkBg: 'rgba(59, 130, 246, 0.25)',
    darkFg: '#93C5FD',
  },
  {
    value: 'MGR-03',
    label: 'Aylin Kaya',
    subtitle: 'Chief Risk Officer',
    bg: '#DCFCE7',
    fg: '#166534',
    darkBg: 'rgba(34, 197, 94, 0.25)',
    darkFg: '#86EFAC',
  },
  {
    value: 'MGR-04',
    label: 'Kenji Takahashi',
    subtitle: 'Director of Treasury',
    bg: '#FEF3C7',
    fg: '#92400E',
    darkBg: 'rgba(245, 158, 11, 0.25)',
    darkFg: '#FCD34D',
  },
];

export const REGION_POLICIES: Record<string, { taxRate: number; rating: number }> = {
  'new york': { taxRate: 21, rating: 5 },
  'san francisco': { taxRate: 22, rating: 5 },
  london: { taxRate: 19, rating: 4 },
  berlin: { taxRate: 25, rating: 4 },
  tokyo: { taxRate: 23, rating: 5 },
  singapore: { taxRate: 10, rating: 5 },
  sydney: { taxRate: 20, rating: 4 },
  toronto: { taxRate: 18, rating: 4 },
  istanbul: { taxRate: 20, rating: 5 },
};

export const SECTOR_BENCHMARKS: Record<string, { quota: number; trend: number[] }> = {
  'enterprise saas': { quota: 88, trend: [30, 45, 52, 68, 74, 85, 95] },
  aerospace: { quota: 76, trend: [40, 42, 55, 60, 58, 72, 80] },
  fintech: { quota: 92, trend: [25, 48, 62, 70, 82, 88, 98] },
  biotechnology: { quota: 68, trend: [20, 35, 30, 55, 62, 70, 75] },
  logistics: { quota: 81, trend: [50, 52, 58, 63, 68, 74, 82] },
  robotics: { quota: 85, trend: [18, 32, 48, 65, 78, 86, 94] },
  'clean energy': { quota: 79, trend: [22, 38, 44, 59, 67, 75, 84] },
};
