import React, { useState } from 'react';
import { PRESET_SAMPLES } from '../data/nexusData';
import { NLPAnalysisResult } from '../types/nexus';

interface AiPipelineSectionProps {
  ticketText: string;
  onTicketTextChange: (val: string) => void;
  analysis: NLPAnalysisResult;
  onAnalyze: (textOverride?: string) => void;
  onQueueAnalyzedTicket: (result: NLPAnalysisResult) => void;
  inputRef?: React.RefObject<HTMLTextAreaElement | null>;
  activeModel: string;
}

export const AiPipelineSection: React.FC<AiPipelineSectionProps> = ({
  ticketText,
  onTicketTextChange,
  analysis,
  onAnalyze,
  onQueueAnalyzedTicket,
  inputRef,
  activeModel,
}) => {
  const [copied, setCopied] = useState(false);
  const [queuedNotice, setQueuedNotice] = useState(false);

  const jsonPayload = {
    ticket_id: analysis.ticketId,
    model: activeModel,
    prediction: {
      category: analysis.category,
      category_confidence: Number((analysis.categoryConfidence / 100).toFixed(3)),
      sentiment: analysis.sentiment,
      sentiment_polarity: analysis.polarity,
      priority: analysis.priority,
      sla_target: analysis.slaTarget,
    },
    nlp_keywords: analysis.lemmas,
  };

  const jsonString = JSON.stringify(jsonPayload, null, 2);

  const handleCopyJson = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(jsonString).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleQueueTicket = () => {
    onQueueAnalyzedTicket(analysis);
    setQueuedNotice(true);
    setTimeout(() => setQueuedNotice(false), 1800);
  };

  const sentimentColor =
    analysis.sentiment === 'Negative'
      ? 'text-error'
      : analysis.sentiment === 'Positive'
      ? 'text-success'
      : 'text-cyan';

  const sentimentIcon =
    analysis.sentiment === 'Negative'
      ? 'sentiment_dissatisfied'
      : analysis.sentiment === 'Positive'
      ? 'sentiment_satisfied'
      : 'sentiment_neutral';

  const priorityColor =
    analysis.priority === 'High'
      ? 'text-orange'
      : analysis.priority === 'Medium'
      ? 'text-warning'
      : 'text-success';

  const lemmaPalette = (idx: number) => {
    if (idx % 3 === 0) return 'bg-cyan-container text-on-cyan-container';
    if (idx % 3 === 1) return 'bg-violet-container text-on-violet-container';
    return 'bg-orange-container text-on-orange-container';
  };

  const featureTextColor = (tone: string) => {
    if (tone === 'orange') return 'text-orange';
    if (tone === 'violet') return 'text-violet';
    if (tone === 'success') return 'text-success';
    return 'text-cyan';
  };

  const featureBarBg = (tone: string) => {
    if (tone === 'orange') return 'bg-orange';
    if (tone === 'violet') return 'bg-violet';
    if (tone === 'success') return 'bg-success';
    return 'bg-cyan';
  };

  return (
    <section
      id="ai-analysis"
      aria-label="AI Analysis and NLP Intelligence"
      className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch"
    >
      {/* Left 5 cols: Live Ticket Input & NLP Preprocessing Visualization */}
      <article
        id="nlp-processing"
        className="lg:col-span-5 bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md"
      >
        <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <div>
            <h2 className="font-title text-title-md text-on-surface">
              AI Analysis &amp; NLP Pipeline
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Test live ticket text through cleaning, tokenization, and lemmatization
            </p>
          </div>
        </header>

        {/* Preset Sample Buttons */}
        <div className="flex flex-wrap items-center gap-gutter-xs">
          <span className="font-label text-label-sm text-on-surface-variant mr-gutter-xs">
            Presets:
          </span>
          {PRESET_SAMPLES.map((sample) => {
            const toneClasses =
              sample.tone === 'cyan'
                ? 'text-cyan hover:border-cyan'
                : sample.tone === 'orange'
                ? 'text-orange hover:border-orange'
                : 'text-success hover:border-success';
            return (
              <button
                key={sample.key}
                type="button"
                onClick={() => {
                  onTicketTextChange(sample.text);
                  onAnalyze(sample.text);
                }}
                className={`px-gutter-sm py-gutter-xs rounded bg-surface-container-high border border-outline-variant font-label text-label-sm transition-colors duration-150 cursor-pointer ${toneClasses}`}
              >
                {sample.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <label
            htmlFor="ticket-input"
            className="font-label text-label-lg text-on-surface"
          >
            Customer Support Message
          </label>
          <textarea
            ref={inputRef}
            id="ticket-input"
            rows={4}
            value={ticketText}
            onChange={(e) => onTicketTextChange(e.target.value)}
            placeholder="Paste or type a customer support message to classify..."
            className="w-full rounded bg-surface-container-lowest border border-outline-variant p-gutter-md font-body text-body-md text-on-surface focus:outline-none focus:border-cyan"
          />
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-mono text-mono-sm text-outline truncate">
              Model: NEXUS-RoBERTa-Support-v4
            </span>
            <button
              type="button"
              onClick={() => onAnalyze()}
              className="shrink-0 whitespace-nowrap inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-primary-container text-on-primary-container font-label text-label-lg hover:bg-tertiary-container transition-colors duration-150 ease-out cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                auto_awesome
              </span>
              <span>Analyze Ticket</span>
            </button>
          </div>
        </div>

        {/* NLP Preprocessing Visualization */}
        <div className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <h3 className="font-title text-title-sm text-on-surface">
              NLP Preprocessing Stages
            </h3>
            <span className="font-mono text-mono-sm text-cyan">4 Stages Complete</span>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface-variant">
                1. Text Cleaning &amp; Normalization
              </span>
              <p className="font-mono text-mono-sm text-on-surface bg-surface-container-lowest p-gutter-sm rounded border border-outline-variant break-words">
                {analysis.cleanedText}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-gutter-sm">
              <div className="bg-surface-container-lowest p-gutter-sm rounded border border-outline-variant">
                <span className="font-label text-label-sm text-on-surface-variant">
                  2. Tokenization
                </span>
                <p className="font-mono text-mono-md text-cyan tabular-nums mt-gutter-xs">
                  {analysis.tokenCount} tokens
                </p>
              </div>
              <div className="bg-surface-container-lowest p-gutter-sm rounded border border-outline-variant">
                <span className="font-label text-label-sm text-on-surface-variant">
                  3. Stopwords Removed
                </span>
                <p className="font-mono text-mono-md text-violet tabular-nums mt-gutter-xs">
                  {analysis.stopwordsRemoved} filtered
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface-variant">
                4. Lemmatized Key Tokens
              </span>
              <div className="flex flex-wrap gap-gutter-xs">
                {analysis.lemmas.length > 0 ? (
                  analysis.lemmas.map((tok, idx) => (
                    <span
                      key={`${tok}-${idx}`}
                      className={`px-gutter-sm py-gutter-xs rounded-full font-mono text-mono-sm ${lemmaPalette(
                        idx
                      )}`}
                    >
                      {tok}
                    </span>
                  ))
                ) : (
                  <span className="font-mono text-mono-sm text-outline">
                    No content tokens detected
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Right 7 cols: AI Prediction Cards + AI Explainability + Structured JSON Output */}
      <article
        id="ai-explainability"
        className="lg:col-span-7 bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md"
      >
        <header className="flex items-center justify-between gap-gutter-sm">
          <div>
            <h2 className="font-title text-title-md text-on-surface">
              AI Prediction &amp; Explainability
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Multi-head classification output with SHAP keyword attribution and JSON schema
            </p>
          </div>
          <span className="shrink-0 whitespace-nowrap font-mono text-mono-sm px-gutter-sm py-gutter-xs rounded-full bg-success-container text-on-success-container tabular-nums">
            Inference: {analysis.inferenceMs}ms
          </span>
        </header>

        {/* 3 AI Prediction Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md items-stretch">
          {/* Category Card */}
          <div className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-xs">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                Category
              </span>
              <span className="material-symbols-outlined text-violet text-title-md" aria-hidden="true">
                category
              </span>
            </div>
            <p className="font-headline text-title-md text-violet">{analysis.category}</p>
            <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
              {analysis.categoryConfidence.toFixed(1)}% confidence
            </p>
          </div>

          {/* Sentiment Card */}
          <div className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-xs">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                Sentiment
              </span>
              <span
                className={`material-symbols-outlined text-title-md ${sentimentColor}`}
                aria-hidden="true"
              >
                {sentimentIcon}
              </span>
            </div>
            <p className={`font-headline text-title-md ${sentimentColor}`}>
              {analysis.sentiment}
            </p>
            <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
              Polarity: {analysis.polarity > 0 ? `+${analysis.polarity}` : analysis.polarity}
            </p>
          </div>

          {/* Priority Card */}
          <div className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-xs">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                Suggested Priority
              </span>
              <span
                className={`material-symbols-outlined text-title-md ${priorityColor}`}
                aria-hidden="true"
              >
                bolt
              </span>
            </div>
            <p className={`font-headline text-title-md ${priorityColor}`}>
              {analysis.priorityLabel}
            </p>
            <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
              SLA Target: {analysis.slaTarget}
            </p>
          </div>
        </div>

        {/* AI Explainability Keywords & Rationale */}
        <div className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <h3 className="font-title text-title-sm text-on-surface">
              Explainability &amp; Extracted Keywords
            </h3>
            <span className="font-label text-label-sm text-cyan">Top Feature Weights</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
            {analysis.features.map((feat, idx) => (
              <div
                key={`${feat.phrase}-${idx}`}
                className="bg-surface-container-lowest p-gutter-sm rounded border border-outline-variant flex flex-col gap-gutter-xs"
              >
                <div className="flex items-center justify-between gap-gutter-xs">
                  <span className="font-mono text-mono-sm text-on-surface truncate">
                    {feat.phrase}
                  </span>
                  <span
                    className={`font-mono text-mono-sm tabular-nums shrink-0 ${featureTextColor(
                      feat.tone
                    )}`}
                  >
                    +{feat.weight.toFixed(2)}
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-surface-container-high overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-200 ${featureBarBg(
                      feat.tone
                    )}`}
                    style={{ width: `${feat.barPercent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="font-body text-body-sm text-on-surface-variant">{analysis.rationale}</p>
        </div>

        {/* Structured JSON Prediction Output */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-sm text-cyan">
              Structured JSON Prediction Output
            </span>
            <div className="flex items-center gap-gutter-xs">
              <button
                type="button"
                onClick={handleQueueTicket}
                className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded bg-primary-container/80 hover:bg-primary-container text-on-primary-container font-mono text-mono-sm transition-colors duration-150 cursor-pointer"
              >
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                  {queuedNotice ? 'check' : 'add_task'}
                </span>
                <span>{queuedNotice ? 'Queued' : 'Queue Ticket'}</span>
              </button>
              <button
                type="button"
                onClick={handleCopyJson}
                className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded bg-surface-container-high text-on-surface-variant hover:text-cyan font-mono text-mono-sm transition-colors duration-150 cursor-pointer"
              >
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                  content_copy
                </span>
                <span>{copied ? 'Copied' : 'Copy JSON'}</span>
              </button>
            </div>
          </div>
          <pre className="font-mono text-mono-sm text-on-surface overflow-x-auto leading-relaxed">
            {jsonString}
          </pre>
        </div>
      </article>
    </section>
  );
};
