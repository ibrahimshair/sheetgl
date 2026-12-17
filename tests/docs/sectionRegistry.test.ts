import { describe, it, expect, vi } from 'vitest';
import { buildDocSections } from '../../src/docs/sectionRegistry';
import { getDocThemeColors } from '../../src/docs/types';
import { COLUMN_GUIDES } from '../../src/docs/data/columnGuides';

const EXPECTED_SECTION_IDS = [
  'quickstart',
  'columns',
  'validation',
  'permissions',
  'events',
  'filtering',
  'excel-ux',
  'batch-store',
  'toolbar-summary',
  'theming-i18n',
  'column-groups-colors',
] as const;

describe('Docs sectionRegistry', () => {
  const createSections = (overrides?: Partial<Parameters<typeof buildDocSections>[0]>) => {
    const onCategoryFilterChange = vi.fn();
    const onSelectColumnType = vi.fn();
    const sections = buildDocSections({
      isDark: false,
      isTR: false,
      colors: getDocThemeColors(false),
      colCategoryFilter: 'all',
      onCategoryFilterChange,
      selectedColumnType: null,
      onSelectColumnType,
      ...overrides,
    });
    return { sections, onCategoryFilterChange, onSelectColumnType };
  };

  it('registers all expected documentation sections in order with unique IDs', () => {
    const { sections } = createSections();
    const ids = sections.map((s) => s.id);

    expect(ids).toEqual([...EXPECTED_SECTION_IDS]);
    expect(new Set(ids).size).toBe(sections.length);
  });

  it('provides complete, non-empty TR and EN metadata for every section and sub-item', () => {
    const { sections } = createSections();

    for (const sec of sections) {
      expect(sec.step.trim().length).toBeGreaterThan(0);
      expect(sec.badgeTr.trim().length).toBeGreaterThan(0);
      expect(sec.badgeEn.trim().length).toBeGreaterThan(0);
      expect(sec.titleTr.trim().length).toBeGreaterThan(0);
      expect(sec.titleEn.trim().length).toBeGreaterThan(0);
      expect(sec.subtitleTr.trim().length).toBeGreaterThan(0);
      expect(sec.subtitleEn.trim().length).toBeGreaterThan(0);
      expect(typeof sec.render).toBe('function');
      expect(sec.subItems.length).toBeGreaterThan(0);

      for (const sub of sec.subItems) {
        expect(sub.id.trim().length).toBeGreaterThan(0);
        expect(sub.labelTr.trim().length).toBeGreaterThan(0);
        expect(sub.labelEn.trim().length).toBeGreaterThan(0);

        if (sub.children) {
          for (const child of sub.children) {
            expect(child.id.trim().length).toBeGreaterThan(0);
            expect(child.labelTr.trim().length).toBeGreaterThan(0);
            expect(child.labelEn.trim().length).toBeGreaterThan(0);
          }
        }
      }
    }
  });

  it('includes all column guide types with overview and formatting child tabs', () => {
    const { sections, onCategoryFilterChange, onSelectColumnType } = createSections();
    const columnsSection = sections.find((s) => s.id === 'columns');
    expect(columnsSection).toBeDefined();

    // 1 playground item + one entry per column guide
    expect(columnsSection!.subItems.length).toBe(COLUMN_GUIDES.length + 1);

    const firstGuide = COLUMN_GUIDES[0];
    const firstGuideItem = columnsSection!.subItems.find((i) => i.id === `col-type-${firstGuide.type}`);
    expect(firstGuideItem).toBeDefined();
    expect(firstGuideItem?.children?.map((c) => c.labelEn)).toEqual(['Overview', 'Formatting']);

    firstGuideItem?.onSelect?.();
    expect(onCategoryFilterChange).toHaveBeenCalledWith('all');
    expect(onSelectColumnType).toHaveBeenCalledWith(firstGuide.type, false);

    // Playground resets selected column type to null
    const playgroundItem = columnsSection!.subItems[0];
    playgroundItem.onSelect?.();
    expect(onSelectColumnType).toHaveBeenCalledWith(null, false);
  });
});
