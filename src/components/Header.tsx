import React from 'react';
import { NavModuleId, TimeframeKey } from '../types/nexus';

interface HeaderProps {
  activeModule: NavModuleId;
  timeframe: TimeframeKey;
  onTimeframeChange: (tf: TimeframeKey) => void;
  onExportReport: () => void;
  onRunPredictionClick: () => void;
  inferenceMs: number;
}

const MODULE_META: Record<NavModuleId, { title: string; subtitle: string }> = {
  'executive-overview': {
    title: 'Executive Overview',
    subtitle: 'Real-time NLP ticket classification, sentiment telemetry, and SLA priority routing',
  },
  'support-tickets': {
    title: 'Support Tickets Queue',
    subtitle: 'Live incoming customer queue scored, prioritized, and routed by NEXUS NLP',
  },
  'ai-analysis': {
    title: 'AI Analysis & Prediction',
    subtitle: 'Multi-head transformer inference for category, sentiment polarity, and SLA prediction',
  },
  'nlp-processing': {
    title: 'NLP Processing Pipeline',
    subtitle: 'Tokenization, normalization, stopword filtering, and lemmatization diagnostics',
  },
  'ai-explainability': {
    title: 'AI Explainability',
    subtitle: 'SHAP-weighted lexical attribution and transparent routing decision rationale',
  },
  insights: {
    title: 'Ticket Analytics & Insights',
    subtitle: 'Volume trajectories, automated triage efficiency, and category distribution trends',
  },
  customers: {
    title: 'Customer Accounts',
    subtitle: 'Enterprise account health, sentiment trajectories, and SLA compliance telemetry',
  },
  'team-performance': {
    title: 'Team Performance',
    subtitle: 'Support specialist resolution velocity, AI-assist adoption, and CSAT scores',
  },
  'reports-export': {
    title: 'Reports & Export',
    subtitle: 'Download structured executive summaries, ticket audit logs, and JSON telemetry',
  },
  'model-center': {
    title: 'Model Center',
    subtitle: 'NEXUS-RoBERTa model calibration, F1 benchmarks, and live inference thresholds',
  },
  settings: {
    title: 'Platform Settings',
    subtitle: 'Configure automated routing thresholds, SLA policies, and PII redaction rules',
  },
};

export const Header: React.FC<HeaderProps> = ({
  activeModule,
  timeframe,
  onTimeframeChange,
  onExportReport,
  onRunPredictionClick,
  inferenceMs,
}) => {
  const meta = MODULE_META[activeModule];

  return (
    <header className="sticky top-0 z-20 bg-surface-container-low border-b border-outline-variant px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
      <div className="flex flex-col gap-gutter-xs min-w-0">
        <h1 className="font-headline text-headline-lg text-on-surface truncate">
          {meta.title}
        </h1>
        <p className="font-body text-body-sm text-on-surface-variant">{meta.subtitle}</p>
      </div>

      <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
        <div className="flex items-center gap-gutter-xs bg-surface-container border border-outline-variant rounded px-gutter-sm py-gutter-xs">
          <span className="inline-block w-2 h-2 rounded-full bg-success" aria-hidden="true" />
          <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums whitespace-nowrap">
            Pipeline Live • {inferenceMs}ms
          </span>
        </div>

        <select
          aria-label="Reporting timeframe"
          value={timeframe}
          onChange={(e) => onTimeframeChange(e.target.value as TimeframeKey)}
          className="bg-surface-container border border-outline-variant rounded px-gutter-md py-gutter-sm font-label text-label-lg text-on-surface focus:outline-none focus:border-cyan cursor-pointer"
        >
          <option value="30d">Last 30 Days</option>
          <option value="7d">Last 7 Days</option>
          <option value="24h">Last 24 Hours</option>
        </select>

        <button
          type="button"
          onClick={onExportReport}
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-surface-container-high text-on-surface border border-outline-variant font-label text-label-lg hover:bg-surface-container-highest transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            download
          </span>
          <span>Export Report</span>
        </button>

        <button
          type="button"
          onClick={onRunPredictionClick}
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-primary-container text-on-primary-container font-label text-label-lg hover:bg-tertiary-container transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            auto_awesome
          </span>
          <span>Run AI Prediction</span>
        </button>
      </div>
    </header>
  );
};
