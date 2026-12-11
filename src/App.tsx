import { useEffect, useRef, useState } from 'react';
import { AiPipelineSection } from './components/AiPipelineSection';
import { AnalyticsSection } from './components/AnalyticsSection';
import { Header } from './components/Header';
import { KpiStrip } from './components/KpiStrip';
import { RecentTicketsTable } from './components/RecentTicketsTable';
import {
  CustomersView,
  ModelCenterView,
  ReportsExportView,
  SettingsView,
  TeamPerformanceView,
} from './components/SecondaryViews';
import { Sidebar } from './components/Sidebar';
import {
  DEFAULT_SETTINGS,
  INITIAL_TICKETS,
  PRESET_SAMPLES,
  TIMEFRAME_DATA,
  analyzeTicketText,
} from './data/nexusData';
import {
  NLPAnalysisResult,
  NavModuleId,
  NexusSettings,
  SupportTicket,
  TicketStatus,
  TimeframeKey,
} from './types/nexus';

const STORAGE_TICKETS_KEY = 'nexus_tickets_v1';
const STORAGE_SETTINGS_KEY = 'nexus_settings_v1';

export default function App() {
  const [activeModule, setActiveModule] = useState<NavModuleId>('executive-overview');
  const [timeframe, setTimeframe] = useState<TimeframeKey>('30d');

  const [tickets, setTickets] = useState<SupportTicket[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_TICKETS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_TICKETS;
  });

  const [settings, setSettings] = useState<NexusSettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_SETTINGS_KEY);
      if (saved) {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_SETTINGS;
  });

  const [ticketText, setTicketText] = useState<string>(PRESET_SAMPLES[0].text);
  const [analysis, setAnalysis] = useState<NLPAnalysisResult>(() =>
    analyzeTicketText(PRESET_SAMPLES[0].text, 'NX-LIVE-9014')
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const ticketInputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_TICKETS_KEY, JSON.stringify(tickets));
    } catch {
      // ignore storage errors
    }
  }, [tickets]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // ignore storage errors
    }
  }, [settings]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const metrics = TIMEFRAME_DATA[timeframe];

  // Calculate live deltas relative to initial seeded tickets so KPIs stay synced with user actions
  const initialOpen = INITIAL_TICKETS.filter((t) => t.status !== 'Resolved').length;
  const initialResolved = INITIAL_TICKETS.filter((t) => t.status === 'Resolved').length;
  const initialHigh = INITIAL_TICKETS.filter((t) => t.priority === 'High').length;

  const currentOpen = tickets.filter((t) => t.status !== 'Resolved').length;
  const currentResolved = tickets.filter((t) => t.status === 'Resolved').length;
  const currentHigh = tickets.filter((t) => t.priority === 'High').length;

  const addedTicketsDelta = tickets.length - INITIAL_TICKETS.length;
  const addedOpenDelta = currentOpen - initialOpen;
  const addedResolvedDelta = currentResolved - initialResolved;
  const addedHighPriorityDelta = currentHigh - initialHigh;

  const handleAnalyze = (textOverride?: string) => {
    const targetText = typeof textOverride === 'string' ? textOverride : ticketText;
    const nextId = `NX-LIVE-${9014 + Math.max(0, addedTicketsDelta)}`;
    const result = analyzeTicketText(targetText, nextId);
    setAnalysis(result);
  };

  const handleRunPredictionClick = () => {
    if (
      activeModule !== 'executive-overview' &&
      activeModule !== 'ai-analysis' &&
      activeModule !== 'nlp-processing' &&
      activeModule !== 'ai-explainability'
    ) {
      setActiveModule('executive-overview');
    }
    setTimeout(() => {
      ticketInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      ticketInputRef.current?.focus();
    }, 60);
    handleAnalyze();
  };

  const handleQueueAnalyzedTicket = (result: NLPAnalysisResult) => {
    const newIdNumber = 8493 + Math.max(0, addedTicketsDelta);
    const shortSubject =
      result.rawText.length > 56
        ? `${result.rawText.slice(0, 56).trim()}...`
        : result.rawText || 'Live Analyzed Support Inquiry';

    const newTicket: SupportTicket = {
      id: `NX-${newIdNumber}`,
      subject: shortSubject,
      customer: 'Live Pipeline Submission',
      message: result.rawText,
      category: result.category,
      sentiment: result.sentiment,
      priority: result.priority,
      confidence: result.categoryConfidence,
      status: 'Open',
      updatedAgo: 'Just now',
      slaTarget: result.slaTarget,
      assignee: 'Auto-Triage',
    };

    setTickets((prev) => [newTicket, ...prev]);
    showToast(`Ticket ${newTicket.id} routed to ${newTicket.category}`);
  };

  const handleUpdateTicketStatus = (id: string, status: TicketStatus) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status, updatedAgo: 'Just now' } : t))
    );
    showToast(`Ticket ${id} updated to ${status}`);
  };

  const handleInspectInNlp = (ticket: SupportTicket) => {
    setTicketText(ticket.message);
    const res = analyzeTicketText(ticket.message, ticket.id);
    setAnalysis(res);
    if (
      activeModule !== 'executive-overview' &&
      activeModule !== 'ai-analysis' &&
      activeModule !== 'nlp-processing' &&
      activeModule !== 'ai-explainability'
    ) {
      setActiveModule('executive-overview');
    }
    setTimeout(() => {
      ticketInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  };

  const triggerDownload = (filename: string, content: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExportCsv = () => {
    const headers = [
      'Ticket ID',
      'Customer',
      'Subject',
      'Category',
      'Sentiment',
      'Priority',
      'Confidence',
      'Status',
      'SLA Target',
      'Updated',
    ];
    const escapeCell = (val: string | number) =>
      `"${String(val).replace(/"/g, '""')}"`;

    const rows = tickets.map((t) =>
      [
        t.id,
        t.customer,
        t.subject,
        t.category,
        t.sentiment,
        t.priority,
        `${t.confidence}%`,
        t.status,
        t.slaTarget,
        t.updatedAgo,
      ]
        .map(escapeCell)
        .join(',')
    );

    const csv = [headers.join(','), ...rows].join('\n');
    triggerDownload(`nexus-support-report-${timeframe}.csv`, csv, 'text/csv;charset=utf-8;');
    showToast(`Exported nexus-support-report-${timeframe}.csv`);
  };

  const handleExportJson = () => {
    const snapshot = {
      generatedAt: new Date().toISOString(),
      timeframe: metrics.label,
      model: settings.activeModel,
      kpis: metrics.kpis,
      categories: metrics.categories,
      statuses: metrics.statuses,
      latestPrediction: analysis,
      tickets,
    };
    triggerDownload(
      `nexus-telemetry-${timeframe}.json`,
      JSON.stringify(snapshot, null, 2),
      'application/json'
    );
    showToast(`Exported nexus-telemetry-${timeframe}.json`);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface text-on-surface">
      <Sidebar
        activeModule={activeModule}
        onSelectModule={setActiveModule}
        openTicketCount={128 + addedOpenDelta}
        activeModel={settings.activeModel}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          activeModule={activeModule}
          timeframe={timeframe}
          onTimeframeChange={setTimeframe}
          onExportReport={handleExportCsv}
          onRunPredictionClick={handleRunPredictionClick}
          inferenceMs={analysis.inferenceMs}
        />

        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-6 right-6 z-40 bg-surface-container-high border border-cyan/60 text-on-surface px-gutter-md py-gutter-sm rounded-md flex items-center gap-gutter-sm shadow-lg"
          >
            <span className="material-symbols-outlined text-success text-title-md" aria-hidden="true">
              check_circle
            </span>
            <span className="font-label text-label-lg">{toastMessage}</span>
          </div>
        )}

        <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg">
          {activeModule === 'executive-overview' && (
            <>
              <KpiStrip
                kpis={metrics.kpis}
                addedTicketsDelta={addedTicketsDelta}
                addedOpenDelta={addedOpenDelta}
                addedResolvedDelta={addedResolvedDelta}
                addedHighPriorityDelta={addedHighPriorityDelta}
              />
              <AnalyticsSection metrics={metrics} />
              <AiPipelineSection
                ticketText={ticketText}
                onTicketTextChange={setTicketText}
                analysis={analysis}
                onAnalyze={handleAnalyze}
                onQueueAnalyzedTicket={handleQueueAnalyzedTicket}
                inputRef={ticketInputRef}
                activeModel={settings.activeModel}
              />
              <RecentTicketsTable
                tickets={tickets}
                onUpdateTicketStatus={handleUpdateTicketStatus}
                onInspectInNlp={handleInspectInNlp}
              />
            </>
          )}

          {activeModule === 'support-tickets' && (
            <RecentTicketsTable
              tickets={tickets}
              onUpdateTicketStatus={handleUpdateTicketStatus}
              onInspectInNlp={handleInspectInNlp}
              expandedMode
            />
          )}

          {(activeModule === 'ai-analysis' ||
            activeModule === 'nlp-processing' ||
            activeModule === 'ai-explainability') && (
            <AiPipelineSection
              ticketText={ticketText}
              onTicketTextChange={setTicketText}
              analysis={analysis}
              onAnalyze={handleAnalyze}
              onQueueAnalyzedTicket={handleQueueAnalyzedTicket}
              inputRef={ticketInputRef}
              activeModel={settings.activeModel}
            />
          )}

          {activeModule === 'insights' && (
            <>
              <KpiStrip
                kpis={metrics.kpis}
                addedTicketsDelta={addedTicketsDelta}
                addedOpenDelta={addedOpenDelta}
                addedResolvedDelta={addedResolvedDelta}
                addedHighPriorityDelta={addedHighPriorityDelta}
              />
              <AnalyticsSection metrics={metrics} />
            </>
          )}

          {activeModule === 'customers' && <CustomersView />}

          {activeModule === 'team-performance' && <TeamPerformanceView />}

          {activeModule === 'reports-export' && (
            <ReportsExportView
              metrics={metrics}
              tickets={tickets}
              analysis={analysis}
              onExportCsv={handleExportCsv}
              onExportJson={handleExportJson}
            />
          )}

          {activeModule === 'model-center' && (
            <ModelCenterView settings={settings} onUpdateSettings={setSettings} />
          )}

          {activeModule === 'settings' && (
            <SettingsView settings={settings} onUpdateSettings={setSettings} />
          )}
        </main>
      </div>
    </div>
  );
}
