import React, { useMemo, useState } from 'react';
import {
  SupportTicket,
  TicketCategory,
  TicketPriority,
  TicketSentiment,
  TicketStatus,
} from '../types/nexus';

interface RecentTicketsTableProps {
  tickets: SupportTicket[];
  onUpdateTicketStatus: (id: string, status: TicketStatus) => void;
  onInspectInNlp: (ticket: SupportTicket) => void;
  expandedMode?: boolean;
}

type QuickFilter = 'all' | 'high-priority' | 'negative';

export const RecentTicketsTable: React.FC<RecentTicketsTableProps> = ({
  tickets,
  onUpdateTicketStatus,
  onInspectInNlp,
  expandedMode = false,
}) => {
  const [quickFilter, setQuickFilter] = useState<QuickFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);

  const highPriorityCount = useMemo(
    () => tickets.filter((t) => t.priority === 'High').length,
    [tickets]
  );
  const negativeCount = useMemo(
    () => tickets.filter((t) => t.sentiment === 'Negative').length,
    [tickets]
  );

  const filteredTickets = useMemo(() => {
    return tickets.filter((t) => {
      if (quickFilter === 'high-priority' && t.priority !== 'High') return false;
      if (quickFilter === 'negative' && t.sentiment !== 'Negative') return false;
      if (categoryFilter !== 'all' && t.category !== categoryFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const match =
          t.id.toLowerCase().includes(q) ||
          t.subject.toLowerCase().includes(q) ||
          t.customer.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [tickets, quickFilter, categoryFilter, searchQuery]);

  const displayedTickets = expandedMode
    ? filteredTickets
    : filteredTickets.slice(0, quickFilter === 'all' && !searchQuery ? 4 : 8);

  const selectedTicket = tickets.find((t) => t.id === selectedTicketId) || null;

  const categoryColor = (cat: TicketCategory) => {
    if (cat === 'Authentication & SSO') return 'text-violet';
    if (cat === 'Billing & Invoices') return 'text-cyan';
    if (cat === 'Technical API') return 'text-violet';
    return 'text-orange';
  };

  const sentimentBadge = (sentiment: TicketSentiment) => {
    if (sentiment === 'Negative') return 'bg-error-container text-on-error-container';
    if (sentiment === 'Positive') return 'bg-success-container text-on-success-container';
    return 'bg-surface-container-highest text-on-surface-variant';
  };

  const priorityBadge = (priority: TicketPriority) => {
    if (priority === 'High') return 'bg-orange-container text-on-orange-container';
    if (priority === 'Medium') return 'bg-warning-container text-on-warning-container';
    return 'bg-surface-container-highest text-on-surface-variant';
  };

  const statusBadge = (status: TicketStatus) => {
    if (status === 'Resolved') return 'bg-success-container text-on-success-container';
    return 'bg-cyan-container text-on-cyan-container';
  };

  return (
    <section
      id="support-tickets"
      aria-label="Recent Ticket Activity"
      className="flex flex-col gap-gutter-md"
    >
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <div>
          <h2 className="font-headline text-headline-md text-on-surface">
            Recent Ticket Activity
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant">
            Live incoming support queue scored and routed by NEXUS NLP
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-xs">
          {expandedMode && (
            <>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ID, customer, subject..."
                aria-label="Search tickets"
                className="bg-surface-container border border-outline-variant rounded px-gutter-md py-gutter-xs font-body text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-cyan"
              />
              <select
                aria-label="Filter by category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="bg-surface-container border border-outline-variant rounded px-gutter-sm py-gutter-xs font-label text-label-sm text-on-surface focus:outline-none focus:border-cyan cursor-pointer"
              >
                <option value="all">All Categories</option>
                <option value="Authentication & SSO">Authentication &amp; SSO</option>
                <option value="Billing & Invoices">Billing &amp; Invoices</option>
                <option value="Technical API">Technical API</option>
                <option value="Account & Security">Account &amp; Security</option>
              </select>
            </>
          )}

          <button
            type="button"
            onClick={() => setQuickFilter('all')}
            className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm transition-colors duration-150 whitespace-nowrap cursor-pointer ${
              quickFilter === 'all'
                ? 'bg-primary-container text-on-primary-container'
                : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
            }`}
          >
            All ({tickets.length})
          </button>
          <button
            type="button"
            onClick={() => setQuickFilter('high-priority')}
            className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm transition-colors duration-150 whitespace-nowrap cursor-pointer ${
              quickFilter === 'high-priority'
                ? 'bg-primary-container text-on-primary-container'
                : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
            }`}
          >
            High Priority ({highPriorityCount})
          </button>
          <button
            type="button"
            onClick={() => setQuickFilter('negative')}
            className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm transition-colors duration-150 whitespace-nowrap cursor-pointer ${
              quickFilter === 'negative'
                ? 'bg-primary-container text-on-primary-container'
                : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Negative Sentiment ({negativeCount})
          </button>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <div className="w-full bg-surface-container border border-outline-variant rounded-md overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container-high border-b border-outline-variant">
              <tr>
                <th
                  scope="col"
                  className="px-gutter-md py-gutter-sm text-on-surface-variant font-label text-label-sm uppercase"
                >
                  Ticket ID
                </th>
                <th
                  scope="col"
                  className="px-gutter-md py-gutter-sm text-on-surface-variant font-label text-label-sm uppercase"
                >
                  Customer &amp; Subject
                </th>
                <th
                  scope="col"
                  className="px-gutter-md py-gutter-sm text-on-surface-variant font-label text-label-sm uppercase"
                >
                  Predicted Category
                </th>
                <th
                  scope="col"
                  className="px-gutter-md py-gutter-sm text-on-surface-variant font-label text-label-sm uppercase"
                >
                  Sentiment
                </th>
                <th
                  scope="col"
                  className="px-gutter-md py-gutter-sm text-on-surface-variant font-label text-label-sm uppercase"
                >
                  Priority
                </th>
                <th
                  scope="col"
                  className="px-gutter-md py-gutter-sm text-on-surface-variant font-label text-label-sm uppercase"
                >
                  Confidence
                </th>
                <th
                  scope="col"
                  className="px-gutter-md py-gutter-sm text-on-surface-variant font-label text-label-sm uppercase"
                >
                  Status
                </th>
                <th
                  scope="col"
                  className="px-gutter-md py-gutter-sm text-on-surface-variant font-label text-label-sm uppercase text-right"
                >
                  Updated
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {displayedTickets.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-gutter-md py-gutter-xl text-center font-body text-body-md text-on-surface-variant"
                  >
                    No tickets match the active filter criteria.{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setQuickFilter('all');
                        setCategoryFilter('all');
                        setSearchQuery('');
                      }}
                      className="text-cyan underline ml-gutter-xs cursor-pointer"
                    >
                      Reset filters
                    </button>
                  </td>
                </tr>
              ) : (
                displayedTickets.map((ticket) => (
                  <tr
                    key={ticket.id}
                    onClick={() => setSelectedTicketId(ticket.id)}
                    className="hover:bg-surface-container-high transition-colors duration-150 ease-out cursor-pointer"
                  >
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-md text-cyan tabular-nums whitespace-nowrap">
                      {ticket.id}
                    </td>
                    <td className="px-gutter-md py-gutter-sm">
                      <p className="font-body text-body-md text-on-surface">{ticket.subject}</p>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {ticket.customer}
                      </p>
                    </td>
                    <td
                      className={`px-gutter-md py-gutter-sm font-body text-body-sm whitespace-nowrap ${categoryColor(
                        ticket.category
                      )}`}
                    >
                      {ticket.category}
                    </td>
                    <td className="px-gutter-md py-gutter-sm">
                      <span
                        className={`inline-flex px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap ${sentimentBadge(
                          ticket.sentiment
                        )}`}
                      >
                        {ticket.sentiment}
                      </span>
                    </td>
                    <td className="px-gutter-md py-gutter-sm">
                      <span
                        className={`inline-flex px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap ${priorityBadge(
                          ticket.priority
                        )}`}
                      >
                        {ticket.priority}
                      </span>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm text-on-surface tabular-nums">
                      {ticket.confidence.toFixed(1)}%
                    </td>
                    <td className="px-gutter-md py-gutter-sm">
                      <span
                        className={`inline-flex px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap ${statusBadge(
                          ticket.status
                        )}`}
                      >
                        {ticket.status}
                      </span>
                    </td>
                    <td className="px-gutter-md py-gutter-sm font-mono text-mono-sm text-on-surface-variant text-right tabular-nums whitespace-nowrap">
                      {ticket.updatedAgo}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Ticket Inspection Modal */}
      {selectedTicket && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Ticket ${selectedTicket.id} details`}
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-gutter-md"
          onClick={() => setSelectedTicketId(null)}
        >
          <div
            className="w-full max-w-2xl bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-start justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md">
              <div>
                <div className="flex items-center gap-gutter-sm">
                  <span className="font-mono text-mono-md text-cyan">{selectedTicket.id}</span>
                  <span className="text-outline">·</span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {selectedTicket.customer}
                  </span>
                </div>
                <h3 className="font-headline text-headline-md text-on-surface mt-gutter-xs">
                  {selectedTicket.subject}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close ticket details"
                onClick={() => setSelectedTicketId(null)}
                className="w-8 h-8 rounded bg-surface-container-high border border-outline-variant text-on-surface-variant hover:text-on-surface flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </header>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
              <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-sm">
                <span className="font-label text-label-sm text-outline">Category</span>
                <p className="font-body text-body-sm text-violet mt-gutter-xs">
                  {selectedTicket.category}
                </p>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-sm">
                <span className="font-label text-label-sm text-outline">Confidence</span>
                <p className="font-mono text-mono-md text-on-surface tabular-nums mt-gutter-xs">
                  {selectedTicket.confidence.toFixed(1)}%
                </p>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-sm">
                <span className="font-label text-label-sm text-outline">SLA Target</span>
                <p className="font-mono text-mono-md text-orange tabular-nums mt-gutter-xs">
                  {selectedTicket.slaTarget}
                </p>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-sm">
                <span className="font-label text-label-sm text-outline">Assignee</span>
                <p className="font-body text-body-sm text-on-surface mt-gutter-xs">
                  {selectedTicket.assignee || 'Auto-Triage'}
                </p>
              </div>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant rounded p-gutter-md">
              <span className="font-label text-label-sm text-cyan block mb-gutter-xs">
                Customer Message Transcript
              </span>
              <p className="font-body text-body-md text-on-surface leading-relaxed">
                {selectedTicket.message}
              </p>
            </div>

            <footer className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-xs">
              <div className="flex items-center gap-gutter-xs">
                <span className="font-label text-label-sm text-on-surface-variant mr-gutter-xs">
                  Status:
                </span>
                {(['Open', 'In Progress', 'Resolved'] as TicketStatus[]).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => onUpdateTicketStatus(selectedTicket.id, st)}
                    className={`px-gutter-sm py-gutter-xs rounded font-label text-label-sm border transition-colors cursor-pointer ${
                      selectedTicket.status === st
                        ? 'bg-primary-container text-on-primary-container border-primary-container'
                        : 'bg-surface-container-high text-on-surface-variant border-outline-variant hover:text-on-surface'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  onInspectInNlp(selectedTicket);
                  setSelectedTicketId(null);
                }}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-primary-container text-on-primary-container font-label text-label-lg hover:bg-tertiary-container transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  auto_awesome
                </span>
                <span>Inspect in NLP Pipeline</span>
              </button>
            </footer>
          </div>
        </div>
      )}
    </section>
  );
};
