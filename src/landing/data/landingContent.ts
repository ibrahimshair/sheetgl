import {
  ComparisonRow,
  InstallCommandItem,
  InstallTabKey,
  LandingFaq,
  LandingFeature,
  LandingStat,
} from '../types';

export const SHEETGL_USAGE_SNIPPET = `import { SheetGL, ColumnDef } from 'sheetgl';

const columns: ColumnDef[] = [
  { id: 'id', title: 'ID', type: 'number', width: 65, pinned: 'left', readonly: true },
  { id: 'company', title: 'Company', type: 'text', width: 220, sortable: true, filterable: true },
  { id: 'balance', title: 'Balance ($)', type: 'currency', width: 150, currencySymbol: '$', summaryType: 'sum' },
  { id: 'rating', title: 'Trust Score', type: 'rating', width: 120 },
];

export default function App() {
  return (
    <div style={{ width: '100%', height: 560 }}>
      <SheetGL dataSource={rows} columns={columns} theme="apple-dark" locale="tr" batchEditMode />
    </div>
  );
}`;

export const FOOTER_CLI_COMMANDS = [
  { id: 'ft-sheetgl', cmd: 'npm i sheetgl' },
  { id: 'ft-npx-init', cmd: 'npx sheetgl init' },
  { id: 'ft-npx-create', cmd: 'npx sheetgl create my-excel-app' },
  { id: 'ft-uxigl', cmd: 'npm i truncgil-uxigl' },
] as const;

export function getInstallCommands(isTR: boolean): Record<InstallTabKey, InstallCommandItem> {
  return {
    npm: {
      label: 'npm',
      cmd: 'npm install sheetgl',
      hint: isTR
        ? 'Tek komutla sıfır bağımlılıklı WebGL & Canvas DataGrid kurulumu'
        : 'Single-command zero-dependency WebGL & Canvas DataGrid install',
    },
    npx: {
      label: 'npx init',
      cmd: 'npx sheetgl init',
      hint: isTR
        ? 'Projenize hazır <SheetGLGrid /> bileşenini üretir'
        : 'Scaffolds a ready-to-use <SheetGLGrid /> component',
    },
    create: {
      label: 'npx create',
      cmd: 'npx sheetgl create my-excel-app',
      hint: isTR
        ? 'Sıfırdan hazır Vite + React + TS + SheetGL uygulaması kurar'
        : 'Scaffolds a standalone Vite + React + TS + SheetGL app',
    },
    pnpm: { label: 'pnpm', cmd: 'pnpm add sheetgl', hint: 'PNPM Workspace' },
    yarn: { label: 'yarn', cmd: 'yarn add sheetgl', hint: 'Yarn Package Manager' },
    bun: { label: 'bun', cmd: 'bun add sheetgl', hint: 'Bun Runtime' },
  };
}

export function getLandingStats(isTR: boolean): LandingStat[] {
  return [
    { value: '100,000+', label: isTR ? 'Satır @ 60 FPS' : 'Rows @ 60 FPS' },
    { value: '25', label: isTR ? 'Yerleşik Sütun Türü' : 'Built-in Column Types' },
    { value: '0', label: isTR ? 'Harici Bağımlılık' : 'Runtime Dependencies' },
    { value: '1 <canvas>', label: isTR ? 'Sıfır DOM Şişkinliği' : 'Zero DOM Bloat' },
    { value: 'MIT ($0)', label: isTR ? 'Açık Kaynak Lisans' : 'Free Commercial Use' },
  ];
}

export function getLandingFeatures(isTR: boolean): LandingFeature[] {
  if (isTR) {
    return [
      {
        icon: '⚡',
        title: 'Yüksek Performanslı HTML5 Canvas Motoru',
        desc: '10.000+ satır ve onlarca sütunu sıfır DOM şişkinliği ile akıcı şekilde çizer. Sağ yan kaydırma göstergesi ve otomatik kenar kaydırma (edge auto-scroll) içerir.',
      },
      {
        icon: '📐',
        title: 'Tam Microsoft Excel Deneyimi',
        desc: 'Sağ alt Fill Handle sürükleme, hücre sağ yanı (+) çoğaltma butonu, Ctrl+D / Ctrl+R, sağ tık menüsü ile satır çoğaltma ve Excel TSV Kopyala/Yapıştır.',
      },
      {
        icon: '🔄',
        title: 'Yaşam Döngüsü Olayları & Backend Senkronizasyonu',
        desc: 'Bir sütun güncellendiğinde (ör. Şehir, Sektör veya Bakiye) ilişkili diğer sütunları doğrudan backend API’den çekerek satırı canlı senkronize eder.',
      },
      {
        icon: '🔒',
        title: '3 Katmanlı Yetkilendirme (Permissions)',
        desc: 'Tablo, sütun ve satır bazlı write / readonly / read izinleri, koşullu düzenleme (canEdit) ve veri doğrulama (validator) kuralları.',
      },
      {
        icon: '💾',
        title: 'Batch Save & Kirli Hücre Takibi',
        desc: 'Eklenen, düzenlenen ve silinen kayıtları yeşil köşe işaretçileriyle izler; tek tıkla Toplu Kayıt (Batch Save), Geri Alma (Discard) ve 100 adımlı Undo/Redo sunar.',
      },
      {
        icon: '🧮',
        title: 'Dinamik Özetler & Çift Modlu Filtreler',
        desc: 'Alt özet satırında ve grup başlıklarında çalışma zamanında SUM, AVG, MIN, MAX, COUNT seçimi; Değer Listesi ve Koşul Kuralı destekli Excel filtreleri.',
      },
    ];
  }
  return [
    {
      icon: '⚡',
      title: 'High-Performance HTML5 Canvas Engine',
      desc: 'Renders 10,000+ rows with zero DOM bloat and ultra-smooth scrolling. Includes right-side live scroll row indicator, quick jump buttons, and edge auto-scrolling.',
    },
    {
      icon: '📐',
      title: 'Complete Microsoft Excel UX',
      desc: 'Bottom-right Fill Handle drag, right-side (+) cell duplicate button, Ctrl+D / Ctrl+R, right-click row duplication, and native Excel TSV Copy/Paste.',
    },
    {
      icon: '🔄',
      title: 'Lifecycle Triggers & Backend Cascade',
      desc: 'When a cell changes (e.g. City, Sector, or Balance), automatically fetches dependent fields from the backend and updates the row in real time.',
    },
    {
      icon: '🔒',
      title: '3-Tier Permissions (Write / ReadOnly)',
      desc: 'Grid-level, column-level, and conditional row-level permissions (canEdit) plus inline validation rules enforced across all edit surfaces.',
    },
    {
      icon: '💾',
      title: 'Batch Save & Dirty State Tracking',
      desc: 'Tracks inserted, modified, and deleted rows with visual Canvas corner markers, atomic Batch Save, Discard, and 100-step Undo/Redo.',
    },
    {
      icon: '🧮',
      title: 'Dynamic Summaries & Dual Filters',
      desc: 'Switch any column summary between SUM, AVG, MIN, MAX, COUNT at runtime, plus live multi-cell selection stats and Excel Value/Condition filters.',
    },
  ];
}

export function getComparisonRows(isTR: boolean): ComparisonRow[] {
  return [
    {
      cap: isTR ? 'Lisans & Maliyet' : 'License & Pricing',
      sheetgl: isTR ? 'MIT (100% Ücretsiz)' : 'MIT (100% Free)',
      ag: isTR ? 'Ticari (~$999+/gel/yıl)' : 'Commercial ($999+/dev/yr)',
      dev: isTR ? 'Ticari (~$499+/gel/yıl)' : 'Commercial ($499+/dev/yr)',
      hot: isTR ? 'Ticari (SaaS/OEM ücretli)' : 'Commercial License',
    },
    {
      cap: isTR ? 'Çizim Motoru' : 'Rendering Engine',
      sheetgl: 'HTML5 Canvas + Micro-DOM',
      ag: 'DOM Virtualization',
      dev: 'DOM Virtualization',
      hot: 'DOM Table',
    },
    {
      cap: isTR ? 'Excel Fill Handle & TSV' : 'Excel Fill Handle & TSV',
      sheetgl: isTR ? 'Yerleşik (Ücretsiz)' : 'Built-in (Free)',
      ag: isTR ? 'Yalnızca Enterprise' : 'Enterprise Only',
      dev: isTR ? 'Sınırlı / Eklenti' : 'Partial / Custom',
      hot: isTR ? 'Yerleşik' : 'Built-in',
    },
    {
      cap: isTR ? 'Batch CRUD & Yeşil Takip' : 'Batch CRUD & Dirty Tracking',
      sheetgl: isTR ? 'Yerleşik (batchEditMode)' : 'Built-in (batchEditMode)',
      ag: isTR ? 'Manuel API' : 'Manual Transaction API',
      dev: isTR ? 'Yerleşik' : 'Built-in',
      hot: isTR ? 'Manuel' : 'Manual',
    },
    {
      cap: isTR ? 'Yerleşik Sütun Türleri' : 'Built-in Column Types',
      sheetgl: isTR ? '25 Sütun Eklentisi' : '25 Column Plugins',
      ag: isTR ? 'Temel + Özel Render' : 'Core + Custom Renderers',
      dev: isTR ? '8+ Temel Editör' : '8+ Core Editors',
      hot: isTR ? '10+ Hücre Tipi' : '10+ Cell Types',
    },
    {
      cap: isTR ? 'Harici Bağımlılık' : 'Runtime Dependencies',
      sheetgl: isTR ? '0 (Sıfır Bağımlılık)' : '0 (Zero Dependencies)',
      ag: isTR ? 'Çekirdek + Modüller' : 'Core + Modules',
      dev: 'DevExtreme Core',
      hot: 'Pikaday, NumPy/etc.',
    },
  ];
}

export function getLandingFaqs(isTR: boolean): LandingFaq[] {
  if (isTR) {
    return [
      {
        q: 'SheetGL, AG Grid veya DevExtreme gibi ticari lisans gerektirir mi?',
        a: 'Hayır. SheetGL sıfırdan MIT lisansı ile geliştirilmiş %100 ücretsiz ve açık kaynaklıdır. Excel Fill Handle, çoklu sütun gruplama, özet satırları ve Batch CRUD gibi kurumsal özellikler geliştirici başı lisans ücreti olmadan sunulur.',
      },
      {
        q: '100.000+ satırda tarayıcı neden donmaz?',
        a: 'SheetGL, O(1) prefix-sum ikili arama ve WeakMap filtre önbelleği kullanarak yalnızca ekranda görünen hücreleri tek bir yüksek DPI HTML5 Canvas üzerine çizer. Aktif düzenlenen tek hücre dışında DOM düğümü oluşturulmaz.',
      },
      {
        q: 'Excel kısayolları, Fill Handle ve TSV kopyala/yapıştır destekleniyor mu?',
        a: 'Evet. Sağ alt köşe Fill Handle akıllı seri doldurma, sağ kenar hızlı çoğaltma (+), Microsoft Excel ve Google Sheets ile tam uyumlu Ctrl+C / Ctrl+V (TSV), Ctrl+D, Ctrl+R, F2 inline edit, 100 adımlı Undo/Redo ve Formül Barı yerleşiktir.',
      },
      {
        q: 'React 18, React 19 ve TypeScript desteği var mı?',
        a: 'Evet. SheetGL katı TypeScript ile yazılmıştır (ColumnDef, SheetGLProps, GridApi tipleri dahil) ve sıfır harici çalışma zamanı bağımlılığı ile React 18 ve React 19 uyumludur.',
      },
      {
        q: 'Batch CRUD ve asenkron backend kademeli güncelleme nasıl çalışır?',
        a: 'batchEditMode={true} ile değiştirilen hücreler yeşil renkle vurgulanır ve onSaving olayında { inserted, updated, deleted } toplu olarak iletilir. Sütunlardaki setCellValue callback’i Promise döndürerek backend’den bağlı alanları güncelleyebilir.',
      },
      {
        q: 'Büyük uzak veri setleri için Server-Side Row Model (SSRM) var mı?',
        a: 'Evet. ServerSideRowStore ve RemoteDataStore sınıfları; blok önbellekleme, viewport tabanlı tembel yükleme, sunucu taraflı sıralama/filtreleme ve skeleton yükleme satırları sunar.',
      },
      {
        q: 'SheetGL kaç adet yerleşik sütun türü içerir?',
        a: 'SheetGL; text, number, currency, percent, boolean, switch, select, dropdown, multiselect, lookup, object, date, datetime, time, email, url, phone, color, progress, rating, sparkline, action, dropdown-button, pdf ve rfi olmak üzere 25 yerleşik sütun eklentisi ve özel ColumnTypeRegistry API’si içerir.',
      },
    ];
  }
  return [
    {
      q: 'Does SheetGL require a commercial AG Grid or DevExtreme license?',
      a: 'No. SheetGL is 100% free and open-source under the MIT license with zero runtime dependencies. Enterprise capabilities such as Excel Fill Handle, multi-column grouping, dynamic summaries, and Batch CRUD are included without per-developer fees.',
    },
    {
      q: 'How does SheetGL handle 100,000+ rows without browser lag?',
      a: 'SheetGL paints only visible viewport cells onto a single high-DPI HTML5 Canvas using O(1) prefix-sum binary search and WeakMap filter caching. A lightweight micro-DOM editor mounts only on the single actively edited cell.',
    },
    {
      q: 'Are Excel shortcuts, Fill Handle, and TSV copy/paste supported?',
      a: 'Yes. Bottom-right Fill Handle auto-incrementing series, right-side quick duplicate (+), native Ctrl+C/Ctrl+V TSV clipboard integration with Excel & Google Sheets, Ctrl+D, Ctrl+R, F2 cell edit, 100-step Undo/Redo, and a live Formula Bar are built in.',
    },
    {
      q: 'Does SheetGL support React 18, React 19, and TypeScript?',
      a: 'Yes. SheetGL is written in strict TypeScript with complete type definitions (ColumnDef, SheetGLProps, GridApi) and supports both React 18 and React 19 with zero external runtime dependencies.',
    },
    {
      q: 'How do Batch CRUD and async cascading backend updates work?',
      a: 'With batchEditMode={true}, modified cells are highlighted in green and committed atomically as { inserted, updated, deleted } via onSaving. Column setCellValue handlers can return a Promise to fetch dependent backend values and update multiple columns.',
    },
    {
      q: 'Does SheetGL support Server-Side Row Model (SSRM) for remote datasets?',
      a: 'Yes. SheetGL provides ServerSideRowStore and RemoteDataStore with block caching, viewport-based lazy fetching, remote sorting and filtering, and skeleton loading rows for million-row APIs.',
    },
    {
      q: 'How many built-in column types does SheetGL include?',
      a: 'SheetGL ships with 25 built-in column plugins—including text, number, currency, percent, boolean, switch, select, dropdown, multiselect, lookup, object, date, datetime, time, email, url, phone, color, progress, rating, sparkline, action, dropdown-button, pdf, and rfi—plus a custom ColumnTypeRegistry API.',
    },
  ];
}
