// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { DocsPortal } from '../../src/DocsPortal';

vi.mock('../../src/docs/components/LiveDemoBox', () => ({
  LiveDemoBox: ({ title }: { title: string }) => (
    <div data-testid="live-demo-box">{title}</div>
  ),
}));

describe('DocsPortal Integration', () => {
  const originalWindowScrollTo = window.scrollTo;
  const originalElementScrollTo = Element.prototype.scrollTo;
  const originalScrollIntoView = Element.prototype.scrollIntoView;

  beforeEach(() => {
    window.scrollTo = vi.fn();
    Element.prototype.scrollTo = vi.fn();
    Element.prototype.scrollIntoView = vi.fn();
  });

  afterEach(() => {
    cleanup();
    window.scrollTo = originalWindowScrollTo;
    Element.prototype.scrollTo = originalElementScrollTo;
    Element.prototype.scrollIntoView = originalScrollIntoView;
    vi.restoreAllMocks();
  });

  it('renders English documentation by default and triggers all header callbacks', () => {
    const onToggleLang = vi.fn();
    const onToggleTheme = vi.fn();
    const onSectionChange = vi.fn();
    const onOpenLanding = vi.fn();
    const onOpenStudio = vi.fn();

    render(
      <DocsPortal
        isDark={false}
        lang="en"
        onToggleLang={onToggleLang}
        onToggleTheme={onToggleTheme}
        onSectionChange={onSectionChange}
        onOpenLanding={onOpenLanding}
        onOpenStudio={onOpenStudio}
      />
    );

    expect(
      screen.getByRole('heading', { level: 1, name: 'Installation, Architecture & Quick Start' })
    ).toBeDefined();
    expect(screen.getByPlaceholderText('Search documentation...')).toBeDefined();

    fireEvent.click(screen.getByTitle('Home'));
    expect(onOpenLanding).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: 'EN' }));
    expect(onToggleLang).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByTitle('Toggle Theme'));
    expect(onToggleTheme).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: /Full Demo/i }));
    expect(onOpenStudio).toHaveBeenCalledTimes(1);
  });

  it('renders Turkish documentation when lang is "tr"', () => {
    render(
      <DocsPortal
        isDark={true}
        lang="tr"
        onToggleLang={vi.fn()}
        onToggleTheme={vi.fn()}
      />
    );

    expect(
      screen.getByRole('heading', { level: 1, name: 'Kurulum, Mimari & Hızlı Başlangıç' })
    ).toBeDefined();
    expect(screen.getByPlaceholderText('Dokümantasyonda ara...')).toBeDefined();
  });

  it('filters sidebar sections with live search query', () => {
    render(
      <DocsPortal
        isDark={false}
        lang="en"
        onToggleLang={vi.fn()}
        onToggleTheme={vi.fn()}
      />
    );

    const searchInput = screen.getByPlaceholderText('Search documentation...');
    fireEvent.change(searchInput, { target: { value: 'Validation' } });

    expect(
      screen.getByRole('button', { name: 'Validation Rules (Static & Deferred Async)' })
    ).toBeDefined();
    expect(screen.queryByText('NPM & NPX CLI Setup')).toBeNull();
  });

  it('navigates between sections and invokes onSectionChange with deep-link support', () => {
    const onSectionChange = vi.fn();

    render(
      <DocsPortal
        isDark={false}
        lang="en"
        initialSectionId="validation"
        onSectionChange={onSectionChange}
        onToggleLang={vi.fn()}
        onToggleTheme={vi.fn()}
      />
    );

    expect(
      screen.getByRole('heading', { level: 1, name: /Validation Rules/i })
    ).toBeDefined();

    const quickstartBtn = screen.getByRole('button', {
      name: 'Installation, Architecture & Quick Start',
    });
    fireEvent.click(quickstartBtn);

    expect(onSectionChange).toHaveBeenCalledWith('quickstart');
  });
});
