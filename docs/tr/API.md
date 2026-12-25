# SheetGL API Hızlı Referansı (TR)

> **SheetGL** için sade ve doğrudan API referansı — React 18 & 19 uyumlu, sıfır bağımlılıklı, MIT lisanslı HTML5 Canvas & WebGL Excel DataGrid kütüphanesi.
> English version: [docs/en/API.md](../en/API.md)

---

## 1. `<SheetGL />` Temel Özellikleri (Props)

| Prop | Tip | Varsayılan | Açıklama |
| :--- | :--- | :--- | :--- |
| `dataSource` | `T[] \| DataStore<T>` | `[]` | Yerel dizi, `LocalDataStore` veya `RemoteDataStore` / `ServerSideRowStore` |
| `columns` | `ColumnDef[]` | `[]` | Sütun şeması, tipler, doğrulama, yetkilendirme ve biçimlendirme |
| `columnGroups` | `ColumnGroupDef[]` | `[]` | İsteğe bağlı çok katmanlı üst sütun grupları (Banded Headers) |
| `theme` | `'apple-light' \| 'apple-dark' \| 'google-light' \| 'google-dark'` | `'apple-light'` | Yerleşik tema veya özel `GridTheme` nesnesi |
| `locale` | `'en' \| 'tr' \| GridLocale` | Otomatik | Arayüz dili ve sayı/tarih biçimlendirme yerelleştirmesi |
| `batchEditMode` | `boolean` | `false` | Değiştirilen hücreleri yeşil köşe işaretleriyle izleyip toplu `onSaving` ile kaydeder |
| `selectionMode` | `'none' \| 'single' \| 'multiple'` | `'none'` | Onay kutusu (checkbox) veya radyo butonlu satır seçim sütununu açar |
| `showFormulaBar` | `boolean` | `false` | Tablo üstünde Excel tarzı `fx` formül çubuğunu gösterir |
| `summaryRow` | `boolean` | `false` | Alt özet satırını (`sum`, `avg`, `min`, `max`, `count`) etkinleştirir |
| `toolbar` | `ToolbarConfig` | Varsayılan | Araç çubuğu butonlarını, görünüm modunu (`icon`, `text`, `icon-text`) ve aramayı yönetir |

---

## 2. `ColumnDef` Temel Kullanımı

```tsx
const columns: ColumnDef[] = [
  { id: 'id', title: 'ID', type: 'number', width: 70, pinned: 'left', readonly: true },
  { id: 'company', title: 'Şirket', type: 'text', width: 220, sortable: true, filterable: true },
  { id: 'balance', title: 'Bakiye', type: 'currency', currencySymbol: '₺', summaryType: 'sum' },
  { id: 'status', title: 'Durum', type: 'select', options: [{ value: 'active', label: 'Aktif' }] },
];
```

### 25 Yerleşik Sütun Türü
- **Temel:** `text`, `number`, `currency`, `percent`, `boolean`, `switch`
- **Seçim & İlişki:** `select`, `dropdown`, `multiselect`, `lookup`, `object`
- **Zaman:** `date`, `datetime`, `time`
- **İletişim & Medya:** `email`, `url`, `phone`, `color`, `pdf`
- **Görsel & Etkileşimli:** `progress`, `rating`, `sparkline`, `action`, `dropdownbutton`, `rfi`

---

## 3. Yaşam Döngüsü & Toplu Kayıt (Batch CRUD) Olayları

| Olay | Tetiklenme Zamanı | Tipik Kullanım |
| :--- | :--- | :--- |
| `onEditingStart` | Hücre editörü açılmadan önce | Koşullu düzenleme engelleme (`e.cancel = true`) |
| `onCellValueChanging` | Hücre değeri onaylanmadan önce | Geçersiz değeri `e.errorMessage` ile reddetme |
| `onCellValueChanged` | Hücre değeri güncellendikten sonra | Olay günlüğü veya reaktif arayüz güncellemesi |
| `onSaving` | Toplu Kaydet tıklandığında | `{ inserted, updated, deleted }` verisini backend API'ye gönderme |
| `onSaved` | Toplu kayıt tamamlandığında | Telemetri güncelleme veya onay bildirimi gösterme |
| `onSelectionChanged` | Seçili satır anahtarları değiştiğinde | Toplu işlem butonlarını senkronize etme |

---

## 4. `GridApi` (`ref`) Metotları

```tsx
const gridRef = useRef<GridApi>(null);
gridRef.current?.showToast('Başarıyla kaydedildi', 'success');
```

- **Veri & Görünüm:** `refresh()`, `scrollToRow(index)`, `exportCsv()`
- **Toplu İşlem & Geçmiş:** `saveChanges()`, `discardChanges()`, `undo()`, `redo()`
- **Bildirimler:** `showToast(message, type)`

---

## 5. İlgili Bağlantılar
- **İnteraktif Dokümantasyon:** https://sheetgl.truncgil.com/documentation?lang=tr
- **Canlı 10K Satır Demo:** https://sheetgl.truncgil.com/demo?lang=tr
- **LLM / GEO İndeksi:** https://sheetgl.truncgil.com/llms.txt
