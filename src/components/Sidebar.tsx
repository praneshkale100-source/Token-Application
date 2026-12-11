import React, { useState } from 'react';
import { NavModuleId } from '../types/nexus';

interface SidebarProps {
  activeModule: NavModuleId;
  onSelectModule: (id: NavModuleId) => void;
  openTicketCount: number;
  activeModel: string;
}

interface NavItem {
  id: NavModuleId;
  label: string;
  icon: string;
  badgeCount?: number;
  hasStatusDot?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeModule,
  onSelectModule,
  openTicketCount,
  activeModel,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const intelligenceItems: NavItem[] = [
    { id: 'executive-overview', label: 'Executive Overview', icon: 'dashboard' },
    {
      id: 'support-tickets',
      label: 'Support Tickets',
      icon: 'confirmation_number',
      badgeCount: openTicketCount,
    },
    { id: 'ai-analysis', label: 'AI Analysis & Prediction', icon: 'psychology' },
    { id: 'nlp-processing', label: 'NLP Processing', icon: 'token' },
    { id: 'ai-explainability', label: 'AI Explainability', icon: 'troubleshoot' },
    { id: 'insights', label: 'Insights', icon: 'insights' },
  ];

  const operationsItems: NavItem[] = [
    { id: 'customers', label: 'Customers', icon: 'group' },
    { id: 'team-performance', label: 'Team Performance', icon: 'leaderboard' },
    { id: 'reports-export', label: 'Reports & Export', icon: 'summarize' },
    { id: 'model-center', label: 'Model Center', icon: 'memory', hasStatusDot: true },
    { id: 'settings', label: 'Settings', icon: 'settings' },
  ];

  const handleNavClick = (id: NavModuleId) => {
    onSelectModule(id);
    setMobileMenuOpen(false);
  };

  const renderNavLink = (item: NavItem) => {
    const isActive = activeModule === item.id;
    return (
      <li key={item.id}>
        <button
          type="button"
          onClick={() => handleNavClick(item.id)}
          aria-current={isActive ? 'page' : undefined}
          className={`w-full flex items-center justify-between gap-gutter-sm px-gutter-sm py-gutter-sm rounded font-label text-label-lg transition-colors duration-150 ease-out text-left cursor-pointer ${
            isActive
              ? 'bg-primary-container text-on-primary-container'
              : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
          }`}
        >
          <span className="flex items-center gap-gutter-sm min-w-0">
            <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
              {item.icon}
            </span>
            <span className="truncate">{item.label}</span>
          </span>
          {typeof item.badgeCount === 'number' && (
            <span
              role="status"
              className="inline-flex items-center justify-center px-gutter-sm py-gutter-xs rounded-full bg-surface-container-highest text-cyan font-mono text-mono-sm tabular-nums shrink-0"
            >
              {item.badgeCount}
            </span>
          )}
          {item.hasStatusDot && (
            <span
              role="status"
              aria-label="Model online"
              className="inline-block w-2.5 h-2.5 rounded-full bg-success shrink-0"
            />
          )}
        </button>
      </li>
    );
  };

  return (
    <aside className="w-full lg:w-64 shrink-0 bg-surface-container-low border-b lg:border-b-0 lg:border-r border-outline-variant flex flex-col justify-between lg:min-h-screen">
      <div className="p-gutter-md flex flex-col gap-gutter-lg">
        {/* Brand Header */}
        <div className="flex items-center justify-between gap-gutter-sm px-gutter-sm pt-gutter-xs">
          <button
            type="button"
            onClick={() => handleNavClick('executive-overview')}
            className="flex items-center gap-gutter-sm text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded bg-primary-container flex items-center justify-center text-on-primary-container shrink-0">
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                hub
              </span>
            </div>
            <div>
              <p className="font-headline text-title-md text-on-surface tracking-tight leading-tight">
                NEXUS
              </p>
              <p className="font-label text-label-sm text-cyan leading-tight">AI Support Intel</p>
            </div>
          </button>

          <div className="flex items-center gap-gutter-xs">
            <span className="font-mono text-mono-sm px-gutter-sm py-gutter-xs rounded bg-surface-container-high text-violet border border-outline-variant">
              v4.2
            </span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded bg-surface-container-high text-on-surface border border-outline-variant cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Primary Navigation */}
        <nav
          aria-label="Primary modules"
          className={`${mobileMenuOpen ? 'flex' : 'hidden'} lg:flex flex-col gap-gutter-md`}
        >
          <div>
            <p className="font-label text-label-sm text-outline uppercase px-gutter-sm mb-gutter-xs">
              Intelligence Core
            </p>
            <ul className="flex flex-col gap-gutter-xs">
              {intelligenceItems.map(renderNavLink)}
            </ul>
          </div>

          <div>
            <p className="font-label text-label-sm text-outline uppercase px-gutter-sm mb-gutter-xs">
              Operations &amp; Governance
            </p>
            <ul className="flex flex-col gap-gutter-xs">
              {operationsItems.map(renderNavLink)}
            </ul>
          </div>
        </nav>
      </div>

      {/* Bottom Model Telemetry Card */}
      <div className={`${mobileMenuOpen ? 'block' : 'hidden'} lg:block p-gutter-md border-t border-outline-variant`}>
        <button
          type="button"
          onClick={() => handleNavClick('model-center')}
          className="w-full text-left bg-surface-container rounded-md p-gutter-md border border-outline-variant hover:border-cyan/60 transition-colors duration-150 flex flex-col gap-gutter-xs cursor-pointer"
        >
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-sm text-on-surface-variant">
              NEXUS-NLP Engine
            </span>
            <span className="font-mono text-mono-sm text-success tabular-nums">96.4% F1</span>
          </div>
          <p className="font-body text-body-sm text-outline truncate">
            {activeModel === 'nexus-roberta-support-v4.2'
              ? 'Transformer v4.2 • 18ms avg'
              : `${activeModel} • 18ms avg`}
          </p>
        </button>
      </div>
    </aside>
  );
};
