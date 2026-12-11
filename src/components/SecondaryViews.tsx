import React, { useState } from 'react';
import { CUSTOMER_ACCOUNTS, TEAM_AGENTS } from '../data/nexusData';
import {
  NLPAnalysisResult,
  NexusSettings,
  SupportTicket,
  TimeframeMetrics,
} from '../types/nexus';

interface CustomersViewProps {
  onFilterCustomerTickets?: () => void;
}

export const CustomersView: React.FC<CustomersViewProps> = () => {
  const [tierFilter, setTierFilter] = useState<string>('All');

  const filtered = CUSTOMER_ACCOUNTS.filter(
    (c) => tierFilter === 'All' || c.tier === tierFilter
  );

  return (
    <section className="flex flex-col gap-gutter-lg">
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <div>
          <h2 className="font-headline text-headline-md text-on-surface">
            Enterprise Account Health &amp; Sentiment
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant">
            Account-level NLP sentiment aggregation, SLA compliance, and escalation risk
          </p>
        </div>
        <div className="flex items-center gap-gutter-xs">
          {['All', 'Enterprise', 'Scale', 'Growth'].map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setTierFilter(tier)}
              className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm transition-colors cursor-pointer ${
                tierFilter === tier
                  ? 'bg-primary-container text-on-primary-container'
                  : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {tier}
            </button>
          ))}
        </div>
      </div>

      <div className="w-full overflow-x-auto bg-surface-container border border-outline-variant rounded-md">
        <table className="w-full text-left border-collapse">
          <thead className="bg-surface-container-high border-b border-outline-variant">
            <tr>
              <th className="px-gutter-md py-gutter-sm font-label text-label-sm text-on-surface-variant uppercase">
                Account
              </th>
              <th className="px-gutter-md py-gutter-sm font-label text-label-sm text-on-surface-variant uppercase">
                Tier
              </th>
              <th className="px-gutter-md py-gutter-sm font-label text-label-sm text-on-surface-variant uppercase">
                Primary Topic
              </th>
              <th className="px-gutter-md py-gutter-sm font-label text-label-sm text-on-surface-variant uppercase">
                Open / 30d
              </th>
              <th className="px-gutter-md py-gutter-sm font-label text-label-sm text-on-surface-variant uppercase">
                Avg Sentiment
              </th>
              <th className="px-gutter-md py-gutter-sm font-label text-label-sm text-on-surface-variant uppercase">
                SLA Met
              </th>
              <th className="px-gutter-md py-gutter-sm font-label text-label-sm text-on-surface-variant uppercase text-right">
                Risk Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {filtered.map((acc) => (
              <tr key={acc.id} className="hover:bg-surface-container-high transition-colors">
                <td className="px-gutter-md py-gutter-sm">
                  <p className="font-body text-body-md text-on-surface">{acc.name}</p>
                  <p className="font-mono text-mono-sm text-outline">{acc.id}</p>
                </td>
                <td className="px-gutter-md py-gutter-sm font-label text-label-lg text-cyan">
                  {acc.tier}
                </td>
                <td className="px-gutter-md py-gutter-sm font-body text-body-sm text-violet">
                  {acc.primaryTopic}
                </td>
                <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm text-on-surface tabular-nums">
                  {acc.openTickets} / {acc.totalTickets30d}
                </td>
                <td
                  className={`px-gutter-md py-gutter-sm font-mono text-mono-sm tabular-nums ${
                    acc.avgSentiment < 0 ? 'text-error' : 'text-success'
                  }`}
                >
                  {acc.avgSentiment > 0 ? `+${acc.avgSentiment.toFixed(2)}` : acc.avgSentiment.toFixed(2)}
                </td>
                <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm text-on-surface tabular-nums">
                  {acc.slaCompliance.toFixed(1)}%
                </td>
                <td className="px-gutter-md py-gutter-sm text-right">
                  <span
                    className={`inline-flex px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm ${
                      acc.riskStatus === 'At Risk'
                        ? 'bg-error-container text-on-error-container'
                        : acc.riskStatus === 'Watch'
                        ? 'bg-warning-container text-on-warning-container'
                        : 'bg-success-container text-on-success-container'
                    }`}
                  >
                    {acc.riskStatus}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export const TeamPerformanceView: React.FC = () => {
  return (
    <section className="flex flex-col gap-gutter-lg">
      <div>
        <h2 className="font-headline text-headline-md text-on-surface">
          Support Specialist Velocity &amp; AI Assist Adoption
        </h2>
        <p className="font-body text-body-sm text-on-surface-variant">
          30-day resolution metrics across specialized routing pods
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        {TEAM_AGENTS.map((agent) => (
          <article
            key={agent.id}
            className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md"
          >
            <header className="flex items-start justify-between gap-gutter-sm">
              <div>
                <h3 className="font-headline text-title-md text-on-surface">{agent.name}</h3>
                <p className="font-body text-body-sm text-on-surface-variant">{agent.role}</p>
              </div>
              <span className="font-mono text-mono-sm px-gutter-sm py-gutter-xs rounded bg-surface-container-high text-violet border border-outline-variant">
                {agent.specialty}
              </span>
            </header>

            <div className="grid grid-cols-3 gap-gutter-sm">
              <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-sm">
                <span className="font-label text-label-sm text-outline">Resolved (30d)</span>
                <p className="font-headline text-title-md text-cyan tabular-nums mt-gutter-xs">
                  {agent.resolved30d}
                </p>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-sm">
                <span className="font-label text-label-sm text-outline">Avg Handle</span>
                <p className="font-headline text-title-md text-on-surface tabular-nums mt-gutter-xs">
                  {agent.avgHandleTime}
                </p>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-sm">
                <span className="font-label text-label-sm text-outline">CSAT</span>
                <p className="font-headline text-title-md text-success tabular-nums mt-gutter-xs">
                  {agent.csat.toFixed(1)} / 5.0
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between font-label text-label-sm">
                <span className="text-on-surface-variant">AI Triage Draft Adoption</span>
                <span className="font-mono text-cyan tabular-nums">{agent.aiAssistAdoption}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                <div
                  className="h-full bg-cyan rounded-full"
                  style={{ width: `${agent.aiAssistAdoption}%` }}
                />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

interface ReportsExportViewProps {
  metrics: TimeframeMetrics;
  tickets: SupportTicket[];
  analysis: NLPAnalysisResult;
  onExportCsv: () => void;
  onExportJson: () => void;
}

export const ReportsExportView: React.FC<ReportsExportViewProps> = ({
  metrics,
  tickets,
  onExportCsv,
  onExportJson,
}) => {
  return (
    <section className="flex flex-col gap-gutter-lg">
      <div>
        <h2 className="font-headline text-headline-md text-on-surface">
          Reports &amp; Telemetry Export
        </h2>
        <p className="font-body text-body-sm text-on-surface-variant">
          Generate downloadable audit packages for {metrics.label} ({tickets.length} live queue records)
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        <article className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <div>
            <h3 className="font-title text-title-md text-on-surface">
              Support Queue Audit CSV
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant mt-gutter-xs">
              Full tabular export containing ticket IDs, customers, predicted categories, sentiment labels, confidence scores, and SLA targets.
            </p>
          </div>
          <button
            type="button"
            onClick={onExportCsv}
            className="self-start inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-primary-container text-on-primary-container font-label text-label-lg hover:bg-tertiary-container transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              download
            </span>
            <span>Download Queue CSV</span>
          </button>
        </article>

        <article className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <div>
            <h3 className="font-title text-title-md text-on-surface">
              Executive Telemetry &amp; NLP JSON Snapshot
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant mt-gutter-xs">
              Structured JSON snapshot of KPIs, trend series, category distributions, and latest live NLP explainability payload.
            </p>
          </div>
          <button
            type="button"
            onClick={onExportJson}
            className="self-start inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-lg hover:bg-surface-container-highest transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              data_object
            </span>
            <span>Download JSON Snapshot</span>
          </button>
        </article>
      </div>
    </section>
  );
};

interface ModelCenterViewProps {
  settings: NexusSettings;
  onUpdateSettings: (next: NexusSettings) => void;
}

export const ModelCenterView: React.FC<ModelCenterViewProps> = ({
  settings,
  onUpdateSettings,
}) => {
  const models = [
    {
      id: 'nexus-roberta-support-v4.2',
      label: 'NEXUS-RoBERTa-Support v4.2',
      f1: '96.4%',
      latency: '18ms',
      precision: '96.8%',
      recall: '96.0%',
      notes: 'Production multi-head classifier tuned on 1.4M enterprise B2B tickets.',
    },
    {
      id: 'nexus-deberta-large-v4.0',
      label: 'NEXUS-DeBERTa-Large v4.0',
      f1: '97.1%',
      latency: '34ms',
      precision: '97.4%',
      recall: '96.8%',
      notes: 'High-accuracy ensemble variant optimized for multi-paragraph compliance escalations.',
    },
    {
      id: 'nexus-distil-edge-v3.9',
      label: 'NEXUS-Distil-Edge v3.9',
      f1: '93.8%',
      latency: '9ms',
      precision: '94.1%',
      recall: '93.5%',
      notes: 'Ultra-low-latency distilled backbone for high-burst webhook streams.',
    },
  ];

  return (
    <section className="flex flex-col gap-gutter-lg">
      <div>
        <h2 className="font-headline text-headline-md text-on-surface">
          Model Registry &amp; Evaluation Benchmarks
        </h2>
        <p className="font-body text-body-sm text-on-surface-variant">
          Select the active inference backbone for live NLP ticket scoring and priority routing
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-md">
        {models.map((m) => {
          const isSelected = settings.activeModel === m.id;
          return (
            <article
              key={m.id}
              className={`bg-surface-container border rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md ${
                isSelected ? 'border-cyan' : 'border-outline-variant'
              }`}
            >
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <h3 className="font-title text-title-md text-on-surface">{m.label}</h3>
                  {isSelected && (
                    <span className="px-gutter-sm py-gutter-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                      Active
                    </span>
                  )}
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">{m.notes}</p>
              </div>

              <div className="grid grid-cols-2 gap-gutter-sm">
                <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-sm">
                  <span className="font-label text-label-sm text-outline">Macro F1</span>
                  <p className="font-mono text-mono-md text-success tabular-nums mt-gutter-xs">
                    {m.f1}
                  </p>
                </div>
                <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-sm">
                  <span className="font-label text-label-sm text-outline">P95 Latency</span>
                  <p className="font-mono text-mono-md text-cyan tabular-nums mt-gutter-xs">
                    {m.latency}
                  </p>
                </div>
                <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-sm">
                  <span className="font-label text-label-sm text-outline">Precision</span>
                  <p className="font-mono text-mono-md text-on-surface tabular-nums mt-gutter-xs">
                    {m.precision}
                  </p>
                </div>
                <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-sm">
                  <span className="font-label text-label-sm text-outline">Recall</span>
                  <p className="font-mono text-mono-md text-on-surface tabular-nums mt-gutter-xs">
                    {m.recall}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onUpdateSettings({ ...settings, activeModel: m.id })}
                disabled={isSelected}
                className={`w-full py-gutter-sm px-gutter-md rounded font-label text-label-lg transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-surface-container-high text-on-surface-variant border border-outline-variant cursor-default'
                    : 'bg-primary-container text-on-primary-container hover:bg-tertiary-container'
                }`}
              >
                {isSelected ? 'Deployed in Pipeline' : 'Activate Model'}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
};

interface SettingsViewProps {
  settings: NexusSettings;
  onUpdateSettings: (next: NexusSettings) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  onUpdateSettings,
}) => {
  const [savedNotice, setSavedNotice] = useState(false);

  const toggleField = (field: keyof NexusSettings) => {
    onUpdateSettings({
      ...settings,
      [field]: !settings[field],
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1500);
  };

  return (
    <section className="flex flex-col gap-gutter-lg max-w-3xl">
      <div className="flex items-center justify-between gap-gutter-sm">
        <div>
          <h2 className="font-headline text-headline-md text-on-surface">
            Routing &amp; Governance Policies
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant">
            Changes take effect immediately across the automated NLP triage pipeline
          </p>
        </div>
        {savedNotice && (
          <span className="px-gutter-sm py-gutter-xs rounded-full bg-success-container text-on-success-container font-label text-label-sm">
            Preferences saved
          </span>
        )}
      </div>

      <div className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-md pb-gutter-md border-b border-outline-variant">
          <div>
            <p className="font-title text-title-sm text-on-surface">
              Autonomous NLP Priority Routing
            </p>
            <p className="font-body text-body-sm text-on-surface-variant">
              Automatically assign P1/P2/P3 queues when model confidence exceeds threshold
            </p>
          </div>
          <button
            type="button"
            onClick={() => toggleField('autoTriageEnabled')}
            className={`px-gutter-md py-gutter-xs rounded font-label text-label-sm border cursor-pointer ${
              settings.autoTriageEnabled
                ? 'bg-success-container text-on-success-container border-success/40'
                : 'bg-surface-container-high text-on-surface-variant border-outline-variant'
            }`}
          >
            {settings.autoTriageEnabled ? 'Enabled' : 'Disabled'}
          </button>
        </div>

        <div className="flex items-center justify-between gap-gutter-md pb-gutter-md border-b border-outline-variant">
          <div>
            <p className="font-title text-title-sm text-on-surface">
              Confidence Routing Threshold
            </p>
            <p className="font-body text-body-sm text-on-surface-variant">
              Minimum classification confidence before skipping human triage review
            </p>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <input
              type="range"
              min={60}
              max={98}
              value={settings.confidenceThreshold}
              onChange={(e) =>
                onUpdateSettings({
                  ...settings,
                  confidenceThreshold: Number(e.target.value),
                })
              }
              className="accent-cyan cursor-pointer"
            />
            <span className="font-mono text-mono-md text-cyan tabular-nums w-12 text-right">
              {settings.confidenceThreshold}%
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-gutter-md pb-gutter-md border-b border-outline-variant">
          <div>
            <p className="font-title text-title-sm text-on-surface">
              Pre-Inference PII Redaction
            </p>
            <p className="font-body text-body-sm text-on-surface-variant">
              Mask emails, tax IDs, and card numbers before tokenization and logging
            </p>
          </div>
          <button
            type="button"
            onClick={() => toggleField('anonymizePii')}
            className={`px-gutter-md py-gutter-xs rounded font-label text-label-sm border cursor-pointer ${
              settings.anonymizePii
                ? 'bg-success-container text-on-success-container border-success/40'
                : 'bg-surface-container-high text-on-surface-variant border-outline-variant'
            }`}
          >
            {settings.anonymizePii ? 'Enabled' : 'Disabled'}
          </button>
        </div>

        <div className="flex items-center justify-between gap-gutter-md">
          <div>
            <p className="font-title text-title-sm text-on-surface">
              P1 Webhook Escalation Alerts
            </p>
            <p className="font-body text-body-sm text-on-surface-variant">
              Trigger immediate incident webhook when High (P1) negative sentiment is detected
            </p>
          </div>
          <button
            type="button"
            onClick={() => toggleField('webhookEscalation')}
            className={`px-gutter-md py-gutter-xs rounded font-label text-label-sm border cursor-pointer ${
              settings.webhookEscalation
                ? 'bg-success-container text-on-success-container border-success/40'
                : 'bg-surface-container-high text-on-surface-variant border-outline-variant'
            }`}
          >
            {settings.webhookEscalation ? 'Enabled' : 'Disabled'}
          </button>
        </div>
      </div>
    </section>
  );
};
