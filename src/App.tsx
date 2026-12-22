import React, { useMemo, useState, useCallback, useEffect, useRef } from 'react';
import { ColumnDef, GridApi, GridEventLogEntry, LocaleEngine, SHEETGL_VERSION } from './datagrid';
import { DocsPortal } from './DocsPortal';
import { LandingPage } from './LandingPage';
import { AppView, RouteState, parseLocationPath, buildRoutePath, syncSeoMeta } from './router';
import { DEFAULT_STUDIO_WIZARD_STATE, StudioWizardState, StudioWizardTab } from './studio/types';
import { CustomColumnDefinitionMeta, generateCustomColumnSampleValue } from './studio/CustomColumnBuilder';
import { generateDemoData } from './app/data/demoDataGenerator';
import { buildCoreColumns } from './app/columns/buildCoreColumns';
import { buildExtendedColumns } from './app/columns/buildExtendedColumns';
import { buildStudioColumnGroups } from './app/columns/studioColumnGroups';
import { StudioTopBar } from './app/components/StudioTopBar';
import { StudioView } from './app/components/StudioView';
import { RecordInspectorModal } from './app/components/RecordInspectorModal';

export function App() {
  const [route, setRoute] = useState<RouteState>(() =>
    typeof window !== 'undefined' ? parseLocationPath(window.location.pathname) : { view: 'landing' }
  );
  const activeView = route.view;
  const [isDark, setIsDark] = useState<boolean>(true);
  const [lang, setLang] = useState<'tr' | 'en'>(() => LocaleEngine.detectBrowserLocaleCode());
  const gridRef = useRef<GridApi>(null);

  const navigate = useCallback((view: AppView, docSection?: string, docSub?: string) => {
    const nextPath = buildRoutePath(view, docSection, docSub);
    if (typeof window !== 'undefined' && window.location.pathname !== nextPath) {
      window.history.pushState({ view, docSection, docSub }, '', nextPath);
    }
    setRoute({ view, docSection, docSub });
  }, []);

  useEffect(() => {
    const onPopState = () => setRoute(parseLocationPath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    syncSeoMeta(route, lang);
  }, [route, lang]);

  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const [wizardOpen, setWizardOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [wizardTab, setWizardTab] = useState<StudioWizardTab>('data');
  const [wizardState, setWizardState] = useState<StudioWizardState>(DEFAULT_STUDIO_WIZARD_STATE);
  const [customColumns, setCustomColumns] = useState<CustomColumnDefinitionMeta[]>([]);
  const [lastSavePayload, setLastSavePayload] = useState<any>(null);
  const [selectedRowKeys, setSelectedRowKeys] = useState<(string | number)[]>([]);
  const [selectedRecordModal, setSelectedRecordModal] = useState<Record<string, any> | null>(null);
  const [eventLogs, setEventLogs] = useState<GridEventLogEntry[]>(() => [
    {
      id: 'init-1',
      timestamp: new Date().toLocaleTimeString(),
      eventName: 'onInitialized',
      summary: `SheetGL v${SHEETGL_VERSION} Enterprise Studio ready (Wizard & Multi-Row Selection active)`,
      status: 'info',
    },
  ]);

  const [landingData] = useState(() => generateDemoData(10000, 'populated'));
  const studioData = useMemo(() => {
    const baseRows = generateDemoData(wizardState.rowCount, wizardState.datasetFillMode);
    if (customColumns.length === 0 || baseRows.length === 0) return baseRows;
    for (let i = 0; i < baseRows.length; i++) {
      const row = baseRows[i];
      for (const meta of customColumns) {
        const colId = meta.columnDef.id;
        if (row[colId] === undefined) {
          row[colId] =
            meta.autoFill === 'sample'
              ? generateCustomColumnSampleValue(meta.columnDef, row.id ?? i + 1)
              : null;
        }
      }
    }
    return baseRows;
  }, [wizardState.rowCount, wizardState.datasetFillMode, customColumns]);

  const pushEventLog = useCallback(
    (eventName: string, summary: string, status: 'info' | 'success' | 'warning' | 'async' = 'info', payload?: any) => {
      setEventLogs((prev) => [
        { id: `${Date.now()}_${Math.random()}`, timestamp: new Date().toLocaleTimeString(), eventName, summary, status, payload },
        ...prev.slice(0, 59),
      ]);
    },
    []
  );

  const columns = useMemo<ColumnDef[]>(
    () => [
      ...buildCoreColumns({ lang, pushEventLog }),
      ...buildExtendedColumns({ lang, pushEventLog, gridRef, onInspectRecord: setSelectedRecordModal }),
    ],
    [lang, pushEventLog]
  );

  const allStudioColumns = useMemo<ColumnDef[]>(() => {
    const customDefs = customColumns.map((m) =>
      m.columnDef.type === 'action' && !m.columnDef.onActionClick
        ? { ...m.columnDef, onActionClick: (row: any) => setSelectedRecordModal(row) }
        : m.columnDef
    );
    return [...columns, ...customDefs];
  }, [columns, customColumns]);

  const activeStudioColumns = useMemo<ColumnDef[]>(() => {
    const enabledSet = new Set(wizardState.enabledColumnIds);
    const filtered = allStudioColumns.filter((col) => enabledSet.has(col.id));
    const baseList = filtered.length > 0 ? filtered : allStudioColumns.slice(0, 3);
    const overrides = wizardState.columnColorOverrides || {};
    return baseList.map((col) => {
      const ov = overrides[col.id];
      if (!ov || (!ov.headerColor && !ov.columnColor)) return col;
      return { ...col, headerColor: ov.headerColor || col.headerColor, columnColor: ov.columnColor || col.columnColor };
    });
  }, [allStudioColumns, wizardState.enabledColumnIds, wizardState.columnColorOverrides]);

  const studioColumnGroups = useMemo(() => buildStudioColumnGroups(wizardState, lang), [wizardState, lang]);

  const handleAddCustomColumn = useCallback(
    (meta: CustomColumnDefinitionMeta) => {
      setCustomColumns((prev) => [...prev, meta]);
      setWizardState((prev) => ({
        ...prev,
        enabledColumnIds: prev.enabledColumnIds.includes(meta.columnDef.id)
          ? prev.enabledColumnIds
          : [...prev.enabledColumnIds, meta.columnDef.id],
      }));
      pushEventLog(
        'onCustomColumnAdded',
        `Added custom column "${meta.columnDef.title}" (${meta.columnDef.id} • ${meta.columnDef.type})`,
        'success',
        { action: 'ADD_CUSTOM_COLUMN', autoFill: meta.autoFill, columnSchema: meta.columnDef }
      );
    },
    [pushEventLog]
  );

  const handleRemoveCustomColumn = useCallback(
    (colId: string) => {
      setCustomColumns((prev) => prev.filter((c) => c.columnDef.id !== colId));
      setWizardState((prev) => ({
        ...prev,
        enabledColumnIds: prev.enabledColumnIds.filter((id) => id !== colId),
      }));
      pushEventLog('onCustomColumnRemoved', `Removed custom column "${colId}"`, 'warning', {
        action: 'REMOVE_CUSTOM_COLUMN',
        columnId: colId,
      });
    },
    [pushEventLog]
  );

  const isTR = lang === 'tr';

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        margin: 0,
        padding: 0,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: isDark ? '#0B0F17' : '#F8FAFC',
        color: isDark ? '#F9FAFB' : '#0F172A',
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Roboto, sans-serif",
      }}
    >
      {activeView === 'studio' && (
        <StudioTopBar
          isDark={isDark}
          isTR={isTR}
          lang={lang}
          isMobile={isMobile}
          wizardOpen={wizardOpen}
          wizardTab={wizardTab}
          rowCount={wizardState.rowCount}
          activeColumnCount={activeStudioColumns.length}
          eventLogCount={eventLogs.length}
          onGoHome={() => navigate('landing')}
          onGoDocs={() => navigate('docs')}
          onToggleWizard={() => {
            if (!wizardOpen) setWizardOpen(true);
            else if (wizardTab === 'diagnostics') setWizardTab('data');
            else setWizardOpen(false);
          }}
          onToggleDiagnostics={() => {
            if (wizardOpen && wizardTab === 'diagnostics') setWizardOpen(false);
            else {
              setWizardTab('diagnostics');
              setWizardOpen(true);
            }
          }}
          onToggleLang={() => setLang((l) => (l === 'tr' ? 'en' : 'tr'))}
          onToggleTheme={() => setIsDark((d) => !d)}
        />
      )}

      <div style={{ flex: 1, display: 'flex', overflow: 'hidden', position: 'relative' }}>
        {activeView === 'studio' && (
          <StudioView
            gridRef={gridRef}
            isDark={isDark}
            isTR={isTR}
            lang={lang}
            studioData={studioData}
            activeStudioColumns={activeStudioColumns}
            allStudioColumns={allStudioColumns}
            studioColumnGroups={studioColumnGroups}
            wizardOpen={wizardOpen}
            wizardTab={wizardTab}
            wizardState={wizardState}
            customColumns={customColumns}
            selectedRowKeys={selectedRowKeys}
            eventLogs={eventLogs}
            lastSavePayload={lastSavePayload}
            onSetIsDark={setIsDark}
            onSetLang={setLang}
            onSetWizardOpen={setWizardOpen}
            onSetWizardTab={setWizardTab}
            onSetWizardState={setWizardState}
            onSetSelectedRowKeys={setSelectedRowKeys}
            onSetLastSavePayload={setLastSavePayload}
            onAddCustomColumn={handleAddCustomColumn}
            onRemoveCustomColumn={handleRemoveCustomColumn}
            onClearLogs={() => setEventLogs([])}
            pushEventLog={pushEventLog}
          />
        )}

        {activeView === 'landing' && (
          <LandingPage
            isDark={isDark}
            lang={lang}
            demoData={landingData}
            demoColumns={columns}
            onOpenStudio={() => navigate('studio')}
            onOpenDocs={() => navigate('docs')}
            onToggleTheme={() => setIsDark((d) => !d)}
            onToggleLang={() => setLang((l) => (l === 'tr' ? 'en' : 'tr'))}
          />
        )}

        {activeView === 'docs' && (
          <DocsPortal
            isDark={isDark}
            lang={lang}
            initialSectionId={route.docSection || 'quickstart'}
            initialSubPath={route.docSub}
            onSectionChange={(secId, subPath) => navigate('docs', secId, subPath)}
            onOpenStudio={() => navigate('studio')}
            onOpenLanding={() => navigate('landing')}
            onToggleTheme={() => setIsDark((d) => !d)}
            onToggleLang={() => setLang((l) => (l === 'tr' ? 'en' : 'tr'))}
          />
        )}

        {selectedRecordModal && (
          <RecordInspectorModal
            record={selectedRecordModal}
            isDark={isDark}
            isTR={isTR}
            isMobile={isMobile}
            onClose={() => setSelectedRecordModal(null)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
