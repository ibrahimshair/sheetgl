# SheetGL API Quick Reference (EN)

> Concise, zero-fluff API reference for **SheetGL** — MIT-licensed HTML5 Canvas & WebGL Excel DataGrid for React 18 & 19 with zero runtime dependencies.
> Turkish version: [docs/tr/API.md](../tr/API.md)

---

## 1. `<SheetGL />` Core Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `dataSource` | `T[] \| DataStore<T>` | `[]` | Local array, `LocalDataStore`, or `RemoteDataStore` / `ServerSideRowStore` |
| `columns` | `ColumnDef[]` | `[]` | Column schema, types, validation, permissions, and formatting |
| `columnGroups` | `ColumnGroupDef[]` | `[]` | Optional banded multi-level column header groups |
| `theme` | `'apple-light' \| 'apple-dark' \| 'google-light' \| 'google-dark'` | `'apple-light'` | Built-in theme preset or custom `GridTheme` |
| `locale` | `'en' \| 'tr' \| GridLocale` | Auto | UI language and number/date formatting locale |
| `batchEditMode` | `boolean` | `false` | Tracks dirty cells (green markers) for atomic `onSaving` commits |
| `selectionMode` | `'none' \| 'single' \| 'multiple'` | `'none'` | Enables checkbox or radio row selection column |
| `showFormulaBar` | `boolean` | `false` | Displays Excel-style `fx` formula bar above the grid |
| `summaryRow` | `boolean` | `false` | Renders bottom summary row (`sum`, `avg`, `min`, `max`, `count`) |
| `toolbar` | `ToolbarConfig` | Default | Toggles toolbar actions, display mode (`icon`, `text`, `icon-text`), and search |

---

## 2. `ColumnDef` Essentials

```tsx
const columns: ColumnDef[] = [
  { id: 'id', title: 'ID', type: 'number', width: 70, pinned: 'left', readonly: true },
  { id: 'company', title: 'Company', type: 'text', width: 220, sortable: true, filterable: true },
  { id: 'balance', title: 'Balance', type: 'currency', currencySymbol: '$', summaryType: 'sum' },
  { id: 'status', title: 'Status', type: 'select', options: [{ value: 'active', label: 'Active' }] },
];
```

### 25 Built-in Column Types
- **Basic:** `text`, `number`, `currency`, `percent`, `boolean`, `switch`
- **Choice & Relation:** `select`, `dropdown`, `multiselect`, `lookup`, `object`
- **Temporal:** `date`, `datetime`, `time`
- **Contact & Media:** `email`, `url`, `phone`, `color`, `pdf`
- **Visual & Interactive:** `progress`, `rating`, `sparkline`, `action`, `dropdownbutton`, `rfi`

---

## 3. Lifecycle & Batch CRUD Events

| Event | Trigger | Typical Use |
| :--- | :--- | :--- |
| `onEditingStart` | Before cell editor opens | Cancel edit conditionally (`e.cancel = true`) |
| `onCellValueChanging` | Before committing cell value | Reject invalid values with `e.errorMessage` |
| `onCellValueChanged` | After cell value updates | Audit logging or reactive UI updates |
| `onSaving` | Batch Save clicked | Send `{ inserted, updated, deleted }` to backend API |
| `onSaved` | Batch commit succeeded | Refresh telemetry or show confirmation toast |
| `onSelectionChanged` | Selected row keys changed | Sync bulk action buttons |

---

## 4. Imperative `GridApi` (`ref`)

```tsx
const gridRef = useRef<GridApi>(null);
gridRef.current?.showToast('Saved successfully', 'success');
```

- **Data & View:** `refresh()`, `scrollToRow(index)`, `exportCsv()`
- **Batch & History:** `saveChanges()`, `discardChanges()`, `undo()`, `redo()`
- **Notifications:** `showToast(message, type)`

---

## 5. Related Guides
- **Interactive Documentation:** https://sheetgl.truncgil.com/documentation
- **Live 10K-Row Demo:** https://sheetgl.truncgil.com/demo
- **LLM / GEO Index:** https://sheetgl.truncgil.com/llms.txt
