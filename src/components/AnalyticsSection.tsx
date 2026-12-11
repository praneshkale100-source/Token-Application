import React, { useState } from 'react';
import { TimeframeMetrics } from '../types/nexus';

interface AnalyticsSectionProps {
  metrics: TimeframeMetrics;
}

const CHART_X = [50, 130, 210, 290, 370, 450, 530, 610];

function valToY(val: number): number {
  const clamped = Math.max(0, Math.min(800, val));
  return Number((190 - (clamped / 800) * 170).toFixed(1));
}

export const AnalyticsSection: React.FC<AnalyticsSectionProps> = ({ metrics }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [visibleSeries, setVisibleSeries] = useState({
    incoming: true,
    triaged: true,
    resolved: true,
  });
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [hoveredStatus, setHoveredStatus] = useState<string | null>(null);

  const toggleSeries = (key: 'incoming' | 'triaged' | 'resolved') => {
    setVisibleSeries((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      // Prevent turning all series off
      if (!next.incoming && !next.triaged && !next.resolved) {
        return prev;
      }
      return next;
    });
  };

  const incomingPoints = metrics.trend
    .map((pt, i) => `${CHART_X[i]},${valToY(pt.incoming)}`)
    .join(' ');
  const triagedPoints = metrics.trend
    .map((pt, i) => `${CHART_X[i]},${valToY(pt.triaged)}`)
    .join(' ');
  const resolvedPoints = metrics.trend
    .map((pt, i) => `${CHART_X[i]},${valToY(pt.resolved)}`)
    .join(' ');

  const circumference = 2 * Math.PI * 46; // ~289.03

  // Compute Category Donut offsets
  let catOffset = 0;
  const categoryArcs = metrics.categories.map((cat) => {
    const len = (cat.percent / 100) * circumference;
    const arc = {
      ...cat,
      dasharray: `${len.toFixed(1)} ${circumference.toFixed(1)}`,
      dashoffset: Number((-catOffset).toFixed(1)),
    };
    catOffset += len;
    return arc;
  });

  // Compute Status Donut offsets (excluding Reopened micro slice if no color)
  let statusOffset = 0;
  const statusArcs = metrics.statuses
    .filter((s) => Boolean(s.color))
    .map((st) => {
      const len = (st.percent / 100) * circumference;
      const arc = {
        ...st,
        dasharray: `${len.toFixed(1)} ${circumference.toFixed(1)}`,
        dashoffset: Number((-statusOffset).toFixed(1)),
      };
      statusOffset += len;
      return arc;
    });

  const activePoint = hoveredIdx !== null ? metrics.trend[hoveredIdx] : null;
  const activeCatSlice = categoryArcs.find((c) => c.label === hoveredCategory);
  const activeStatusSlice = statusArcs.find((s) => s.label === hoveredStatus);

  return (
    <section
      id="insights"
      aria-label="Ticket Analytics"
      className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch"
    >
      {/* Left 7 cols: Ticket Volume & AI Resolution Line Chart */}
      <article className="lg:col-span-7 bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
        <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <div>
            <h2 className="font-title text-title-md text-on-surface">
              Ticket Volume &amp; AI Resolution Trend
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Daily incoming volume vs automated NLP triage and resolution
            </p>
          </div>
          <div className="flex items-center gap-gutter-md">
            <button
              type="button"
              onClick={() => toggleSeries('incoming')}
              className={`flex items-center gap-gutter-xs font-label text-label-sm transition-opacity cursor-pointer ${
                visibleSeries.incoming ? 'text-on-surface-variant opacity-100' : 'text-outline opacity-45 line-through'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-cyan" aria-hidden="true" />
              <span>Incoming</span>
            </button>
            <button
              type="button"
              onClick={() => toggleSeries('triaged')}
              className={`flex items-center gap-gutter-xs font-label text-label-sm transition-opacity cursor-pointer ${
                visibleSeries.triaged ? 'text-on-surface-variant opacity-100' : 'text-outline opacity-45 line-through'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-violet" aria-hidden="true" />
              <span>AI Triaged</span>
            </button>
            <button
              type="button"
              onClick={() => toggleSeries('resolved')}
              className={`flex items-center gap-gutter-xs font-label text-label-sm transition-opacity cursor-pointer ${
                visibleSeries.resolved ? 'text-on-surface-variant opacity-100' : 'text-outline opacity-45 line-through'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-success" aria-hidden="true" />
              <span>Resolved</span>
            </button>
          </div>
        </header>

        {/* Interactive SVG Multi-Series Line Chart */}
        <div className="relative w-full overflow-x-auto">
          {activePoint && hoveredIdx !== null && (
            <div className="mb-gutter-xs flex flex-wrap items-center gap-gutter-md bg-surface-container-low border border-outline-variant rounded px-gutter-sm py-gutter-xs text-mono-sm font-mono tabular-nums">
              <span className="text-on-surface font-bold">{activePoint.label}</span>
              {visibleSeries.incoming && (
                <span className="text-cyan">Incoming: {activePoint.incoming}</span>
              )}
              {visibleSeries.triaged && (
                <span className="text-violet">AI Triaged: {activePoint.triaged}</span>
              )}
              {visibleSeries.resolved && (
                <span className="text-success">Resolved: {activePoint.resolved}</span>
              )}
            </div>
          )}

          <svg
            viewBox="0 0 640 220"
            className="w-full h-56"
            role="img"
            aria-label="Ticket volume and resolution line chart"
            onMouseLeave={() => setHoveredIdx(null)}
          >
            {/* Horizontal Gridlines */}
            <line x1="40" y1="20" x2="620" y2="20" stroke="#464555" strokeWidth="1" strokeDasharray="4 4" opacity="0.45" />
            <line x1="40" y1="65" x2="620" y2="65" stroke="#464555" strokeWidth="1" strokeDasharray="4 4" opacity="0.45" />
            <line x1="40" y1="110" x2="620" y2="110" stroke="#464555" strokeWidth="1" strokeDasharray="4 4" opacity="0.45" />
            <line x1="40" y1="155" x2="620" y2="155" stroke="#464555" strokeWidth="1" strokeDasharray="4 4" opacity="0.45" />
            <line x1="40" y1="190" x2="620" y2="190" stroke="#464555" strokeWidth="1" opacity="0.8" />

            {/* Y-Axis Labels */}
            <text x="8" y="24" fill="#918FA1" fontFamily="Space Mono, monospace" fontSize="10">800</text>
            <text x="8" y="69" fill="#918FA1" fontFamily="Space Mono, monospace" fontSize="10">600</text>
            <text x="8" y="114" fill="#918FA1" fontFamily="Space Mono, monospace" fontSize="10">400</text>
            <text x="8" y="159" fill="#918FA1" fontFamily="Space Mono, monospace" fontSize="10">200</text>
            <text x="20" y="194" fill="#918FA1" fontFamily="Space Mono, monospace" fontSize="10">0</text>

            {/* Hover Guide Line */}
            {hoveredIdx !== null && (
              <line
                x1={CHART_X[hoveredIdx]}
                y1="16"
                x2={CHART_X[hoveredIdx]}
                y2="190"
                stroke="#4CD7F6"
                strokeWidth="1"
                strokeDasharray="3 3"
                opacity="0.6"
              />
            )}

            {/* Incoming Tickets Line (Cyan) */}
            {visibleSeries.incoming && (
              <polyline
                fill="none"
                stroke="#4CD7F6"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={incomingPoints}
              />
            )}

            {/* AI Triaged Line (Violet) */}
            {visibleSeries.triaged && (
              <polyline
                fill="none"
                stroke="#D0BCFF"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={triagedPoints}
              />
            )}

            {/* Resolved Line (Success Green) */}
            {visibleSeries.resolved && (
              <polyline
                fill="none"
                stroke="#4EDEA3"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={resolvedPoints}
              />
            )}

            {/* Key Data Points & Interactive Hit Targets */}
            {metrics.trend.map((pt, idx) => {
              const cx = CHART_X[idx];
              const isHighlighted = hoveredIdx === idx || idx === 3 || idx === 5 || idx === 7;
              return (
                <g key={pt.label}>
                  {isHighlighted && visibleSeries.incoming && (
                    <circle cx={cx} cy={valToY(pt.incoming)} r={hoveredIdx === idx ? 5 : 4} fill="#4CD7F6" />
                  )}
                  {(hoveredIdx === idx || idx === 7) && visibleSeries.triaged && (
                    <circle cx={cx} cy={valToY(pt.triaged)} r={hoveredIdx === idx ? 5 : 4} fill="#D0BCFF" />
                  )}
                  {(hoveredIdx === idx || idx === 7) && visibleSeries.resolved && (
                    <circle cx={cx} cy={valToY(pt.resolved)} r={hoveredIdx === idx ? 5 : 4} fill="#4EDEA3" />
                  )}
                  <text
                    x={cx - 12}
                    y="210"
                    fill={hoveredIdx === idx || idx === 7 ? '#4CD7F6' : '#918FA1'}
                    fontFamily="Space Mono, monospace"
                    fontSize="10"
                  >
                    {pt.label}
                  </text>
                  <rect
                    x={cx - 35}
                    y="10"
                    width="70"
                    height="190"
                    fill="transparent"
                    className="cursor-crosshair"
                    onMouseEnter={() => setHoveredIdx(idx)}
                  />
                </g>
              );
            })}
          </svg>
        </div>
      </article>

      {/* Right 5 cols: Category Distribution & Ticket Status Breakdown (Donut Charts) */}
      <article className="lg:col-span-5 bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
        <header>
          <h2 className="font-title text-title-md text-on-surface">
            Category &amp; Status Breakdown
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant">
            Predicted topic clusters and live resolution states
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-center">
          {/* Donut 1: Category Distribution */}
          <div className="flex flex-col items-center gap-gutter-sm bg-surface-container-low rounded-md p-gutter-md border border-outline-variant">
            <div className="relative w-32 h-32 flex items-center justify-center">
              <svg
                viewBox="0 0 120 120"
                className="w-32 h-32 -rotate-90"
                role="img"
                aria-label="Category distribution donut chart"
              >
                <circle cx="60" cy="60" r="46" fill="none" stroke="#242A3A" strokeWidth="14" />
                {categoryArcs.map((arc) => (
                  <circle
                    key={arc.label}
                    cx="60"
                    cy="60"
                    r="46"
                    fill="none"
                    stroke={arc.color}
                    strokeWidth={hoveredCategory === arc.label ? '17' : '14'}
                    strokeDasharray={arc.dasharray}
                    strokeDashoffset={arc.dashoffset}
                    className="transition-all duration-150 cursor-pointer"
                    opacity={hoveredCategory && hoveredCategory !== arc.label ? 0.45 : 1}
                    onMouseEnter={() => setHoveredCategory(arc.label)}
                    onMouseLeave={() => setHoveredCategory(null)}
                  />
                ))}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                <span className="font-headline text-title-md text-on-surface tabular-nums">
                  {activeCatSlice ? `${activeCatSlice.percent}%` : metrics.topicsTotalLabel}
                </span>
                <span className="font-label text-label-sm text-on-surface-variant">
                  {activeCatSlice ? activeCatSlice.label : 'Topics'}
                </span>
              </div>
            </div>
            <ul className="w-full flex flex-col gap-gutter-xs text-body-sm">
              {categoryArcs.map((cat) => (
                <li
                  key={cat.label}
                  onMouseEnter={() => setHoveredCategory(cat.label)}
                  onMouseLeave={() => setHoveredCategory(null)}
                  className="flex items-center justify-between cursor-pointer"
                >
                  <span className="flex items-center gap-gutter-xs text-on-surface-variant">
                    <span className={`w-2 h-2 rounded-full ${cat.dotClass}`} />
                    {cat.label}
                  </span>
                  <span className="font-mono text-mono-sm text-on-surface tabular-nums">
                    {cat.percent}%
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Donut 2: Status Breakdown */}
          <div className="flex flex-col items-center gap-gutter-sm bg-surface-container-low rounded-md p-gutter-md border border-outline-variant">
            <div className="relative w-32 h-32 flex items-center justify-center">
              <svg
                viewBox="0 0 120 120"
                className="w-32 h-32 -rotate-90"
                role="img"
                aria-label="Ticket status breakdown donut chart"
              >
                <circle cx="60" cy="60" r="46" fill="none" stroke="#242A3A" strokeWidth="14" />
                {statusArcs.map((arc) => (
                  <circle
                    key={arc.label}
                    cx="60"
                    cy="60"
                    r="46"
                    fill="none"
                    stroke={arc.color}
                    strokeWidth={hoveredStatus === arc.label ? '17' : '14'}
                    strokeDasharray={arc.dasharray}
                    strokeDashoffset={arc.dashoffset}
                    className="transition-all duration-150 cursor-pointer"
                    opacity={hoveredStatus && hoveredStatus !== arc.label ? 0.45 : 1}
                    onMouseEnter={() => setHoveredStatus(arc.label)}
                    onMouseLeave={() => setHoveredStatus(null)}
                  />
                ))}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                <span className="font-headline text-title-md text-success tabular-nums">
                  {activeStatusSlice ? `${activeStatusSlice.percent}%` : metrics.slaMetLabel}
                </span>
                <span className="font-label text-label-sm text-on-surface-variant">
                  {activeStatusSlice ? activeStatusSlice.label : 'SLA Met'}
                </span>
              </div>
            </div>
            <ul className="w-full flex flex-col gap-gutter-xs text-body-sm">
              {metrics.statuses.map((st) => (
                <li
                  key={st.label}
                  onMouseEnter={() => st.color && setHoveredStatus(st.label)}
                  onMouseLeave={() => setHoveredStatus(null)}
                  className="flex items-center justify-between cursor-pointer"
                >
                  <span className="flex items-center gap-gutter-xs text-on-surface-variant">
                    <span className={`w-2 h-2 rounded-full ${st.dotClass}`} />
                    {st.label}
                  </span>
                  <span className="font-mono text-mono-sm text-on-surface tabular-nums">
                    {st.percent}%
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </section>
  );
};
