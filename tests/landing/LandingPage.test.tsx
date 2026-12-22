// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react';
import { LandingPage } from '../../src/LandingPage';
import landingPageRaw from '../../src/LandingPage.tsx?raw';

vi.mock('../../src/datagrid', () => ({
  SHEETGL_VERSION: '2.2.8',
  SheetGLLogo: () => <span data-testid="sheetgl-logo" />,
  SheetGL: () => <div data-testid="sheetgl-preview-grid" />,
}));

const landingModules = import.meta.glob('../../src/landing/**/*.{ts,tsx}', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const MAX_MODULAR_LINES = 300;

describe('LandingPage Modular Architecture & i18n', () => {
  const originalScrollTo = window.scrollTo;
  const originalScrollIntoView = Element.prototype.scrollIntoView;

  beforeEach(() => {
    window.scrollTo = vi.fn();
    Element.prototype.scrollIntoView = vi.fn();
  });

  afterEach(() => {
    cleanup();
    window.scrollTo = originalScrollTo;
    Element.prototype.scrollIntoView = originalScrollIntoView;
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  const renderLanding = (overrides?: Partial<React.ComponentProps<typeof LandingPage>>) => {
    const props: React.ComponentProps<typeof LandingPage> = {
      isDark: false,
      lang: 'en',
      demoData: [],
      demoColumns: [],
      onOpenStudio: vi.fn(),
      onOpenDocs: vi.fn(),
      onToggleTheme: vi.fn(),
      onToggleLang: vi.fn(),
      ...overrides,
    };
    render(<LandingPage {...props} />);
    return props;
  };

  it('renders English hero, GEO/AEO sections, comparison table, FAQ, and keyboard-accessible logo button', () => {
    const props = renderLanding({ lang: 'en', isDark: false });

    expect(screen.getByRole('heading', { level: 1 })).toBeDefined();
    expect(screen.getByText('What is SheetGL?')).toBeDefined();
    expect(screen.getByText('Enterprise Architecture & Capabilities')).toBeDefined();
    expect(screen.getByText('Frequently Asked Questions')).toBeDefined();
    expect(screen.getByTestId('sheetgl-preview-grid')).toBeDefined();

    fireEvent.click(screen.getByRole('button', { name: 'SheetGL Home' }));
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });

    fireEvent.click(screen.getByTitle('Switch to Turkish'));
    expect(props.onToggleLang).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByTitle('Toggle Theme'));
    expect(props.onToggleTheme).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: 'Documentation' }));
    expect(props.onOpenDocs).toHaveBeenCalledTimes(1);
  });

  it('renders Turkish localized content when lang is "tr"', () => {
    renderLanding({ lang: 'tr', isDark: true });

    expect(screen.getByText('SheetGL Nedir?')).toBeDefined();
    expect(screen.getByText('Kurumsal Mimari ve Öne Çıkan Yetenekler')).toBeDefined();
    expect(screen.getByText('Sıkça Sorulan Sorular')).toBeDefined();
    expect(screen.getByRole('button', { name: 'Örnek Kullanım (TSX)' })).toBeDefined();
  });

  it('switches CLI tabs, handles clipboard rejections & timer resets safely, and toggles TSX usage', () => {
    vi.useFakeTimers();
    const writeText = vi.fn().mockRejectedValue(new Error('Clipboard denied'));
    Object.assign(navigator, { clipboard: { writeText } });

    renderLanding({ lang: 'en', isDark: false });

    expect(screen.getByText('npm install sheetgl')).toBeDefined();

    fireEvent.click(screen.getByRole('button', { name: 'pnpm' }));
    expect(screen.getByText('pnpm add sheetgl')).toBeDefined();

    fireEvent.click(screen.getByRole('button', { name: 'Copy' }));
    expect(writeText).toHaveBeenCalledWith('pnpm add sheetgl');
    expect(screen.getByRole('button', { name: 'Copied' })).toBeDefined();

    act(() => {
      vi.advanceTimersByTime(2100);
    });
    expect(screen.getByRole('button', { name: 'Copy' })).toBeDefined();

    const usageToggle = screen.getByRole('button', { name: 'Code Usage (TSX)' });
    fireEvent.click(usageToggle);
    expect(screen.getByText(/export default function App/)).toBeDefined();
    expect(screen.getByRole('button', { name: 'Hide Code' })).toBeDefined();
  });

  it('keeps LandingPage.tsx and all src/landing modules strictly <= 300 lines', () => {
    const landingPageLines = landingPageRaw.split(/\r?\n/).length;
    expect(
      landingPageLines,
      `src/LandingPage.tsx exceeded ${MAX_MODULAR_LINES} lines (${landingPageLines})`
    ).toBeLessThanOrEqual(MAX_MODULAR_LINES);

    const entries = Object.entries(landingModules);
    expect(entries.length).toBeGreaterThanOrEqual(9);

    for (const [filePath, source] of entries) {
      const lineCount = source.split(/\r?\n/).length;
      expect(
        lineCount,
        `${filePath} exceeded ${MAX_MODULAR_LINES} lines (${lineCount})`
      ).toBeLessThanOrEqual(MAX_MODULAR_LINES);
    }
  });
});
