import { ColumnDef } from '../types/grid';

/**
 * Escape XML entities for Microsoft Office SpreadsheetML (2003 XML).
 */
export function escapeXml(val: string): string {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Serialize a single cell to SpreadsheetML `<Cell>` XML with type-aware StyleID.
 */
export function buildExcelCellXml(
  col: ColumnDef,
  raw: unknown,
  formatFallback: (col: ColumnDef, value: unknown) => string
): string {
  if (raw === null || raw === undefined || raw === '') {
    return '    <Cell ss:StyleID="Default"><Data ss:Type="String"></Data></Cell>';
  }

  const type = (col.type || '').toLowerCase();
  if (
    (type === 'number' || type === 'currency' || type === 'percent' || type === 'progress') &&
    typeof raw === 'number'
  ) {
    const styleId =
      type === 'currency'
        ? 'CurrencyStyle'
        : type === 'percent'
        ? 'PercentStyle'
        : 'NumberStyle';
    return `    <Cell ss:StyleID="${styleId}"><Data ss:Type="Number">${raw}</Data></Cell>`;
  }

  if (type === 'boolean' || type === 'switch' || typeof raw === 'boolean') {
    return `    <Cell ss:StyleID="BooleanStyle"><Data ss:Type="Boolean">${raw ? 1 : 0}</Data></Cell>`;
  }

  if ((type === 'date' || type === 'datetime') && raw) {
    try {
      const dateObj = raw instanceof Date ? raw : new Date(raw as string | number);
      if (!isNaN(dateObj.getTime())) {
        const iso = dateObj.toISOString();
        return `    <Cell ss:StyleID="DateStyle"><Data ss:Type="DateTime">${iso}</Data></Cell>`;
      }
    } catch {
      // Fallback to formatted string
    }
  }

  const formatted = formatFallback(col, raw);
  return `    <Cell ss:StyleID="Default"><Data ss:Type="String">${escapeXml(formatted)}</Data></Cell>`;
}

/**
 * Build standard SpreadsheetML stylesheet definitions.
 */
export function buildExcelStylesXml(): string {
  return ` <Styles>
  <Style ss:ID="Default" ss:Name="Normal">
   <Alignment ss:Vertical="Center"/>
   <Borders/>
   <Font ss:FontName="Segoe UI" ss:Size="10" ss:Color="#1F2937"/>
   <Interior/>
   <NumberFormat/>
   <Protection/>
  </Style>
  <Style ss:ID="HeaderStyle">
   <Alignment ss:Horizontal="Left" ss:Vertical="Center"/>
   <Borders>
    <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D1D5DB"/>
   </Borders>
   <Font ss:FontName="Segoe UI" ss:Size="10" ss:Bold="1" ss:Color="#111827"/>
   <Interior ss:Color="#F3F4F6" ss:Pattern="Solid"/>
  </Style>
  <Style ss:ID="NumberStyle">
   <Alignment ss:Horizontal="Right" ss:Vertical="Center"/>
   <NumberFormat ss:Format="#,##0.00"/>
  </Style>
  <Style ss:ID="CurrencyStyle">
   <Alignment ss:Horizontal="Right" ss:Vertical="Center"/>
   <NumberFormat ss:Format="#,##0.00"/>
  </Style>
  <Style ss:ID="PercentStyle">
   <Alignment ss:Horizontal="Right" ss:Vertical="Center"/>
   <NumberFormat ss:Format="0.0%"/>
  </Style>
  <Style ss:ID="DateStyle">
   <Alignment ss:Horizontal="Center" ss:Vertical="Center"/>
   <NumberFormat ss:Format="yyyy-mm-dd"/>
  </Style>
  <Style ss:ID="BooleanStyle">
   <Alignment ss:Horizontal="Center" ss:Vertical="Center"/>
  </Style>
 </Styles>`;
}

/**
 * Assemble complete SpreadsheetML Workbook XML document.
 */
export function buildExcelWorkbookXml(params: {
  author: string;
  sheetName: string;
  colXml: string;
  headerRowXml: string;
  rowsXml: string[];
}): string {
  const { author, sheetName, colXml, headerRowXml, rowsXml } = params;
  return `<?xml version="1.0" encoding="utf-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:html="http://www.w3.org/TR/REC-html40">
 <DocumentProperties xmlns="urn:schemas-microsoft-com:office:office">
  <Author>${escapeXml(author)}</Author>
  <Created>${new Date().toISOString()}</Created>
 </DocumentProperties>
${buildExcelStylesXml()}
 <Worksheet ss:Name="${escapeXml(sheetName)}">
  <Table>
${colXml}
${headerRowXml}${rowsXml.join('\n')}
  </Table>
 </Worksheet>
</Workbook>`;
}
