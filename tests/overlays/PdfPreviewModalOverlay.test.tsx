// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { PdfPreviewModalOverlay } from '../../src/datagrid/overlays/PdfPreviewModalOverlay';
import { appleLight } from '../../src/datagrid/theme/presets/appleLight';
import { enUS } from '../../src/datagrid/i18n/locales/enUS';
import { trTR } from '../../src/datagrid/i18n/locales/trTR';

describe('PdfPreviewModalOverlay Component', () => {
  const sampleModal = {
    url: 'https://cdn.example.com/docs/invoice-2026.pdf',
    title: 'Annual Invoice Report',
  };

  it('should render PDF header badge, title, url, iframe, and English action links', () => {
    const { container } = render(
      <PdfPreviewModalOverlay
        modal={sampleModal}
        theme={appleLight}
        locale={enUS}
        onClose={vi.fn()}
      />
    );

    expect(screen.getByText('PDF VIEW')).toBeDefined();
    expect(screen.getByText('Annual Invoice Report')).toBeDefined();
    expect(screen.getByText(sampleModal.url)).toBeDefined();
    expect(screen.getByText('Open in New Tab')).toBeDefined();

    const iframe = container.querySelector('iframe');
    expect(iframe).not.toBeNull();
    expect(iframe?.getAttribute('src')).toBe(`${sampleModal.url}#toolbar=1&navpanes=0`);
  });

  it('should render Turkish localized action labels when locale is trTR', () => {
    render(
      <PdfPreviewModalOverlay
        modal={sampleModal}
        theme={appleLight}
        locale={trTR}
        onClose={vi.fn()}
      />
    );

    expect(screen.getByText('Yeni Sekmede Aç')).toBeDefined();
  });

  it('should trigger onClose on Escape key, backdrop click, and close button', () => {
    const onClose = vi.fn();
    const { container } = render(
      <PdfPreviewModalOverlay
        modal={sampleModal}
        theme={appleLight}
        locale={enUS}
        onClose={onClose}
      />
    );

    // Escape key
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);

    // Backdrop click
    const backdrop = container.firstChild as HTMLElement;
    fireEvent.click(backdrop);
    expect(onClose).toHaveBeenCalledTimes(2);

    // Close button
    const closeBtn = screen.getByRole('button');
    fireEvent.click(closeBtn);
    expect(onClose).toHaveBeenCalledTimes(3);
  });
});
