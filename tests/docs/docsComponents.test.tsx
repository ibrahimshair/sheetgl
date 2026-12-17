// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { getDocThemeColors } from '../../src/docs/types';
import { CodeBlock } from '../../src/docs/components/CodeBlock';
import { Callout } from '../../src/docs/components/Callout';
import { SimpleTable } from '../../src/docs/components/SimpleTable';
import { renderHighlightedLine } from '../../src/docs/utils/syntaxHighlighter';

describe('Docs UI Components', () => {
  const lightColors = getDocThemeColors(false);
  const darkColors = getDocThemeColors(true);

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('CodeBlock', () => {
    it('renders title, language badge, line count, and localized copy label', () => {
      const writeText = vi.fn().mockResolvedValue(undefined);
      Object.assign(navigator, { clipboard: { writeText } });

      const sampleCode = "import { SheetGL } from 'sheetgl';\nconst rows = 100;";
      render(
        <CodeBlock
          id="demo-code"
          title="QuickStart.tsx"
          langBadge="TSX"
          code={sampleCode}
          isDark={false}
          isTR={false}
          colors={lightColors}
        />
      );

      expect(screen.getByText('QuickStart.tsx')).toBeDefined();
      expect(screen.getByText('TSX')).toBeDefined();
      expect(screen.getByText('(2 lines)')).toBeDefined();

      const copyBtn = screen.getByRole('button', { name: 'Copy Code' });
      fireEvent.click(copyBtn);

      expect(writeText).toHaveBeenCalledWith(sampleCode);
      expect(screen.getByRole('button', { name: '✓ Copied' })).toBeDefined();
    });

    it('renders Turkish copy button labels when isTR is true', () => {
      const writeText = vi.fn().mockResolvedValue(undefined);
      Object.assign(navigator, { clipboard: { writeText } });

      render(
        <CodeBlock
          id="tr-code"
          title="Baslangic.tsx"
          code="npm install sheetgl"
          langBadge="BASH"
          isDark={true}
          isTR={true}
          colors={darkColors}
        />
      );

      const copyBtn = screen.getByRole('button', { name: 'Kodu Kopyala' });
      fireEvent.click(copyBtn);
      expect(screen.getByRole('button', { name: '✓ Kopyalandı' })).toBeDefined();
    });
  });

  describe('Callout', () => {
    it('renders title, children, and variant icon for info, tip, and warning', () => {
      const { rerender } = render(
        <Callout type="info" title="Info Note" isDark={false} colors={lightColors}>
          Helpful details
        </Callout>
      );
      expect(screen.getByText('Info Note')).toBeDefined();
      expect(screen.getByText('Helpful details')).toBeDefined();

      rerender(
        <Callout type="tip" title="Pro Tip" isDark={true} colors={darkColors}>
          Use WebGL batching
        </Callout>
      );
      expect(screen.getByText('Pro Tip')).toBeDefined();
      expect(screen.getByText('Use WebGL batching')).toBeDefined();

      rerender(
        <Callout type="warning" title="Caution" isDark={false} colors={lightColors}>
          Keep files under 300 lines
        </Callout>
      );
      expect(screen.getByText('Caution')).toBeDefined();
      expect(screen.getByText('Keep files under 300 lines')).toBeDefined();
    });
  });

  describe('SimpleTable', () => {
    it('renders table headers and all body cells', () => {
      render(
        <SimpleTable
          headers={['Prop', 'Type', 'Default']}
          rows={[
            ['locale', 'string', "'en-US'"],
            ['rowHeight', 'number', '32'],
          ]}
          colors={lightColors}
        />
      );

      expect(screen.getByText('Prop')).toBeDefined();
      expect(screen.getByText('Type')).toBeDefined();
      expect(screen.getByText('Default')).toBeDefined();
      expect(screen.getByText('locale')).toBeDefined();
      expect(screen.getByText("'en-US'")).toBeDefined();
      expect(screen.getByText('rowHeight')).toBeDefined();
      expect(screen.getByText('32')).toBeDefined();
    });
  });

  describe('renderHighlightedLine', () => {
    it('highlights comment lines and TSX tokens without throwing', () => {
      const { container: commentContainer } = render(
        <div>{renderHighlightedLine('// SheetGL comment', true)}</div>
      );
      expect(commentContainer.textContent).toBe('// SheetGL comment');

      const { container: codeContainer } = render(
        <div>{renderHighlightedLine("const grid = new SheetGL({ rows: 50, dark: true });", false)}</div>
      );
      expect(codeContainer.textContent).toBe("const grid = new SheetGL({ rows: 50, dark: true });");
      expect(codeContainer.querySelectorAll('span').length).toBeGreaterThanOrEqual(4);
    });
  });
});
