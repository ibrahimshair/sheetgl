import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import {
  isValidationValueEmpty,
  normalizeValidationResult,
} from '../../src/datagrid/core/validation/Deferred';
import { evaluateSyncValidationRule } from '../../src/datagrid/core/validation/syncRuleEvaluators';
import {
  buildExcelCellXml,
  buildExcelWorkbookXml,
  escapeXml,
} from '../../src/datagrid/export/excelXmlBuilder';

const ROOT = path.resolve(__dirname, '../..');

describe('ValidationEngine & ExportEngine modularity (<300 lines)', () => {
  const files = [
    'src/datagrid/core/ValidationEngine.ts',
    'src/datagrid/core/validation/Deferred.ts',
    'src/datagrid/core/validation/syncRuleEvaluators.ts',
    'src/datagrid/export/ExportEngine.ts',
    'src/datagrid/export/excelXmlBuilder.ts',
  ];

  for (const relPath of files) {
    it(`${relPath} stays strictly under 300 lines`, () => {
      const content = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
      const lineCount = content.split(/\r?\n/).length;
      expect(lineCount).toBeLessThan(300);
    });
  }
});

describe('Extracted validation helpers', () => {
  it('detects empty values across primitives, arrays, and objects', () => {
    expect(isValidationValueEmpty(null)).toBe(true);
    expect(isValidationValueEmpty(undefined)).toBe(true);
    expect(isValidationValueEmpty('   ')).toBe(true);
    expect(isValidationValueEmpty([])).toBe(true);
    expect(isValidationValueEmpty({})).toBe(true);
    expect(isValidationValueEmpty(0)).toBe(false);
    expect(isValidationValueEmpty(false)).toBe(false);
    expect(isValidationValueEmpty({ a: 1 })).toBe(false);
  });

  it('normalizes boolean, string, and object validation results', () => {
    expect(normalizeValidationResult(true, 'fallback')).toEqual({ valid: true });
    expect(normalizeValidationResult(false, 'fallback')).toEqual({
      valid: false,
      message: 'fallback',
    });
    expect(normalizeValidationResult('Custom error', 'fallback')).toEqual({
      valid: false,
      message: 'Custom error',
    });
    expect(normalizeValidationResult('   ', 'fallback')).toEqual({ valid: true });
    expect(normalizeValidationResult({ valid: false }, 'fallback')).toEqual({
      valid: false,
      message: 'fallback',
    });
  });

  it('evaluates sync rules with TR/EN localization and returns null for custom/async', () => {
    const trReq = evaluateSyncValidationRule({ type: 'required' }, '', {}, 'E-posta', true);
    expect(trReq?.valid).toBe(false);
    expect(trReq?.message).toContain('boş bırakılamaz');

    const enUrl = evaluateSyncValidationRule({ type: 'url' }, 'not a url', {}, 'Website', false);
    expect(enUrl?.valid).toBe(false);
    expect(enUrl?.message).toContain('valid URL');

    const customReturn = evaluateSyncValidationRule(
      { type: 'custom', validationCallback: () => true },
      'abc',
      {},
      'Code',
      false
    );
    expect(customReturn).toBeNull();
  });
});

describe('Extracted Excel SpreadsheetML XML builder', () => {
  it('escapes XML special characters safely', () => {
    expect(escapeXml(`A & B < "C" > 'D'`)).toBe('A &amp; B &lt; &quot;C&quot; &gt; &apos;D&apos;');
  });

  it('serializes currency, percent, boolean, date, and fallback cells', () => {
    const fallback = (_col: any, val: unknown) => String(val);

    expect(
      buildExcelCellXml({ id: 'price', title: 'Price', type: 'currency' }, 42.5, fallback)
    ).toContain('ss:StyleID="CurrencyStyle"><Data ss:Type="Number">42.5</Data>');

    expect(
      buildExcelCellXml({ id: 'ratio', title: 'Ratio', type: 'percent' }, 0.75, fallback)
    ).toContain('ss:StyleID="PercentStyle"><Data ss:Type="Number">0.75</Data>');

    expect(
      buildExcelCellXml({ id: 'active', title: 'Active', type: 'boolean' }, true, fallback)
    ).toContain('ss:StyleID="BooleanStyle"><Data ss:Type="Boolean">1</Data>');

    expect(
      buildExcelCellXml(
        { id: 'dt', title: 'Date', type: 'date' },
        new Date('2026-12-28T00:00:00.000Z'),
        fallback
      )
    ).toContain('ss:StyleID="DateStyle"><Data ss:Type="DateTime">2026-12-28T00:00:00.000Z</Data>');

    expect(buildExcelCellXml({ id: 'note', title: 'Note' }, 'a & b', fallback)).toContain(
      '<Data ss:Type="String">a &amp; b</Data>'
    );
  });

  it('assembles a valid SpreadsheetML workbook wrapper with escaped metadata', () => {
    const xml = buildExcelWorkbookXml({
      author: 'SheetGL & Team',
      sheetName: 'Q4 <Report>',
      colXml: '   <Column ss:Width="90"/>',
      headerRowXml: '',
      rowsXml: [],
    });
    expect(xml).toContain('<Author>SheetGL &amp; Team</Author>');
    expect(xml).toContain('<Worksheet ss:Name="Q4 &lt;Report&gt;">');
    expect(xml).toContain('ss:ID="HeaderStyle"');
  });
});
