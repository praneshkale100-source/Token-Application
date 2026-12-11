import React from 'react';
import { TimeframeMetrics } from '../types/nexus';

interface KpiStripProps {
  kpis: TimeframeMetrics['kpis'];
  addedTicketsDelta: number;
  addedOpenDelta: number;
  addedResolvedDelta: number;
  addedHighPriorityDelta: number;
}

export const KpiStrip: React.FC<KpiStripProps> = ({
  kpis,
  addedTicketsDelta,
  addedOpenDelta,
  addedResolvedDelta,
  addedHighPriorityDelta,
}) => {
  const totalTickets = kpis.totalTickets + addedTicketsDelta;
  const openTickets = Math.max(0, kpis.openTickets + addedOpenDelta);
  const resolvedTickets = Math.max(0, kpis.resolvedTickets + addedResolvedDelta);
  const highPriority = Math.max(0, kpis.highPriority + addedHighPriorityDelta);

  return (
    <section
      id="executive-overview"
      aria-label="Executive KPIs"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-stretch"
    >
      {/* KPI 1: Total Tickets */}
      <article className="h-full bg-surface-container border border-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm">
        <header className="flex items-center justify-between gap-gutter-sm">
          <h2 className="font-title text-title-sm text-on-surface-variant">Total Tickets</h2>
          <span className="material-symbols-outlined text-cyan text-title-md" aria-hidden="true">
            confirmation_number
          </span>
        </header>
        <div>
          <p className="font-headline text-headline-lg text-on-surface tabular-nums">
            {totalTickets.toLocaleString()}
          </p>
          <p className="font-body text-body-sm text-success mt-gutter-xs tabular-nums">
            {kpis.totalDelta}
          </p>
        </div>
      </article>

      {/* KPI 2: Open Tickets */}
      <article className="h-full bg-surface-container border border-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm">
        <header className="flex items-center justify-between gap-gutter-sm">
          <h2 className="font-title text-title-sm text-on-surface-variant">Open Tickets</h2>
          <span className="material-symbols-outlined text-violet text-title-md" aria-hidden="true">
            pending_actions
          </span>
        </header>
        <div>
          <p className="font-headline text-headline-lg text-on-surface tabular-nums">
            {openTickets.toLocaleString()}
          </p>
          <p className="font-body text-body-sm text-cyan mt-gutter-xs tabular-nums">
            {kpis.openDelta}
          </p>
        </div>
      </article>

      {/* KPI 3: Resolved Tickets */}
      <article className="h-full bg-surface-container border border-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm">
        <header className="flex items-center justify-between gap-gutter-sm">
          <h2 className="font-title text-title-sm text-on-surface-variant">Resolved Tickets</h2>
          <span className="material-symbols-outlined text-success text-title-md" aria-hidden="true">
            task_alt
          </span>
        </header>
        <div>
          <p className="font-headline text-headline-lg text-on-surface tabular-nums">
            {resolvedTickets.toLocaleString()}
          </p>
          <p className="font-body text-body-sm text-success mt-gutter-xs tabular-nums">
            {kpis.resolvedRate}
          </p>
        </div>
      </article>

      {/* KPI 4: High-Priority Tickets */}
      <article className="h-full bg-surface-container border border-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm">
        <header className="flex items-center justify-between gap-gutter-sm">
          <h2 className="font-title text-title-sm text-on-surface-variant">High-Priority</h2>
          <span className="material-symbols-outlined text-orange text-title-md" aria-hidden="true">
            priority_high
          </span>
        </header>
        <div>
          <p className="font-headline text-headline-lg text-on-surface tabular-nums">
            {highPriority.toLocaleString()}
          </p>
          <p className="font-body text-body-sm text-orange mt-gutter-xs tabular-nums">
            {kpis.approachingSla}
          </p>
        </div>
      </article>

      {/* KPI 5: Avg Resolution Time */}
      <article className="h-full bg-surface-container border border-outline-variant rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm">
        <header className="flex items-center justify-between gap-gutter-sm">
          <h2 className="font-title text-title-sm text-on-surface-variant">Avg Resolution</h2>
          <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">
            schedule
          </span>
        </header>
        <div>
          <p className="font-headline text-headline-lg text-on-surface tabular-nums">
            {kpis.avgResolution}
          </p>
          <p className="font-body text-body-sm text-success mt-gutter-xs tabular-nums">
            {kpis.aiSpeedup}
          </p>
        </div>
      </article>
    </section>
  );
};
