import { DatasetFillMode } from '../../studio/types';
import {
  MANAGER_LOOKUP_OPTIONS,
  REGION_POLICIES,
  STATUS_OPTIONS,
} from './studioOptions';

const CITIES = [
  'New York',
  'San Francisco',
  'London',
  'Berlin',
  'Tokyo',
  'Singapore',
  'Sydney',
  'Toronto',
];

const CATEGORIES = [
  'Enterprise SaaS',
  'Aerospace',
  'FinTech',
  'Biotechnology',
  'Logistics',
  'Robotics',
  'Clean Energy',
];

const COMPANIES = [
  'Acme Global Holding',
  'Nexus Cloud Technologies',
  'Apex Logistics International',
  'Vertex BioPharma Labs',
  'Quantum Dynamics Corp.',
  'Hyperion Infrastructure',
  'Starlight AI Robotics',
  'Nova Clean Materials',
  'Horizon Digital Systems',
  'Vanguard Enterprise FinTech',
  'Atlas Aerospace Systems',
  'Meridian Capital Partners',
  'CyberCore Security Group',
  'Solaris Green Energy',
  'Omega Autonomous Freight',
];

const TAG_COMBOS = [
  ['SOC2', 'GDPR'],
  ['ISO27001', 'SOC2', 'AISAFE'],
  ['GDPR', 'PCIDSS'],
  ['HIPAA', 'ISO27001'],
  ['SOC2', 'PCIDSS', 'GDPR'],
  ['AISAFE', 'ISO27001'],
];

const CUTOFF_TIMES = ['08:30', '09:00', '11:30', '14:00', '16:30', '17:45', '18:00'];
const BRAND_COLORS = ['#38BDF8', '#6366F1', '#8B5CF6', '#10B981', '#F59E0B', '#EC4899'];
const TIERS = ['Enterprise', 'Strategic', 'Growth', 'Core'];
const SLAS = ['99.99%', '99.95%', '99.90%'];

export function generateDemoData(
  count: number = 10000,
  fillMode: DatasetFillMode = 'populated'
): Record<string, any>[] {
  if (count <= 0 || fillMode === 'empty') {
    return [];
  }

  const isSparse = fillMode === 'sparse';
  const rows: Record<string, any>[] = [];

  for (let i = 1; i <= count; i++) {
    const city = isSparse && i % 3 === 0 ? null : CITIES[i % CITIES.length];
    const category = isSparse && i % 4 === 0 ? null : CATEGORIES[i % CATEGORIES.length];
    const status = STATUS_OPTIONS[i % STATUS_OPTIONS.length];
    const company = isSparse && i % 7 === 0 ? '' : COMPANIES[i % COMPANIES.length];
    const manager = MANAGER_LOOKUP_OPTIONS[i % MANAGER_LOOKUP_OPTIONS.length];
    const balance = Math.round((Math.sin(i) * 50000 + 65000) * 100) / 100;
    const taxRate = city ? (REGION_POLICIES[city.toLowerCase()]?.taxRate ?? 20) : 20;
    const netBalance = Math.round(balance * (1 - taxRate / 100) * 100) / 100;
    const yoyGrowth = isSparse && i % 5 === 0 ? null : Math.round(Math.cos(i * 1.3) * 240) / 10;
    const progress = (i * 7) % 101;
    const rating = (i % 5) + 1;
    const isApproved = i % 3 === 0;
    const isActiveSwitch = i % 2 === 0;
    const tags = isSparse && i % 3 === 1 ? [] : [...TAG_COMBOS[i % TAG_COMBOS.length]];
    const cutoffTime = isSparse && i % 4 === 1 ? null : CUTOFF_TIMES[i % CUTOFF_TIMES.length];
    const slug = (company || 'enterprise').toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 12);
    const metadata = {
      tier: TIERS[i % TIERS.length],
      sla: SLAS[i % SLAS.length],
      costCenter: `CC-${200 + (i % 40)}`,
    };
    const email = isSparse && i % 3 === 2 ? '' : `finance@${slug}.io`;
    const website = isSparse && i % 4 === 2 ? '' : `https://${slug}.io`;
    const phone =
      isSparse && i % 5 === 1
        ? ''
        : `+1 (${210 + (i % 700)}) ${300 + (i % 600)}-${1000 + (i % 8999)}`;
    const tagColor = BRAND_COLORS[i % BRAND_COLORS.length];

    const sparkline = [
      Math.round(Math.abs(Math.sin(i) * 50) + 10),
      Math.round(Math.abs(Math.cos(i) * 60) + 15),
      Math.round(Math.abs(Math.sin(i + 1) * 80) + 20),
      Math.round(Math.abs(Math.cos(i + 2) * 45) + 30),
      Math.round(Math.abs(Math.sin(i + 3) * 95) + 25),
      Math.round(Math.abs(Math.cos(i + 4) * 70) + 40),
      Math.round(Math.abs(Math.sin(i + 5) * 85) + 50),
    ];

    const yr = 2025;
    const mon = String((i % 12) + 1).padStart(2, '0');
    const day = String((i % 28) + 1).padStart(2, '0');
    const hh = String(8 + (i % 11)).padStart(2, '0');
    const mm = String((i * 5) % 60).padStart(2, '0');

    rows.push({
      id: i,
      code: `ACC-${100000 + i}`,
      company,
      managerId: isSparse && i % 4 === 3 ? null : manager.value,
      metadata,
      city,
      category,
      status: status.value,
      tags,
      balance,
      taxRate,
      netBalance,
      yoyGrowth,
      rating,
      progress,
      sparkline,
      date: `${yr}-${mon}-${day}`,
      lastAuditAt: `${yr}-${mon}-${day} ${hh}:${mm}`,
      cutoffTime,
      email,
      website,
      phone,
      tagColor,
      isApproved,
      isActiveSwitch,
    });
  }
  return rows;
}
