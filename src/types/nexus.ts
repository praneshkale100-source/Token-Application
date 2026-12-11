export type TimeframeKey = '30d' | '7d' | '24h';

export type NavModuleId =
  | 'executive-overview'
  | 'support-tickets'
  | 'ai-analysis'
  | 'nlp-processing'
  | 'ai-explainability'
  | 'insights'
  | 'customers'
  | 'team-performance'
  | 'reports-export'
  | 'model-center'
  | 'settings';

export type TicketSentiment = 'Negative' | 'Neutral' | 'Positive';
export type TicketPriority = 'High' | 'Medium' | 'Low';
export type TicketStatus = 'Open' | 'In Progress' | 'Resolved';
export type TicketCategory =
  | 'Authentication & SSO'
  | 'Billing & Invoices'
  | 'Technical API'
  | 'Account & Security';

export interface SupportTicket {
  id: string;
  subject: string;
  customer: string;
  message: string;
  category: TicketCategory;
  sentiment: TicketSentiment;
  priority: TicketPriority;
  confidence: number;
  status: TicketStatus;
  updatedAgo: string;
  slaTarget: string;
  assignee?: string;
}

export interface ExplainFeature {
  phrase: string;
  weight: number;
  barPercent: number;
  tone: 'orange' | 'violet' | 'cyan' | 'success';
}

export interface NLPAnalysisResult {
  ticketId: string;
  rawText: string;
  cleanedText: string;
  tokenCount: number;
  stopwordsRemoved: number;
  lemmas: string[];
  category: TicketCategory;
  categoryConfidence: number;
  sentiment: TicketSentiment;
  polarity: number;
  priorityLabel: string;
  priority: TicketPriority;
  slaTarget: string;
  features: ExplainFeature[];
  rationale: string;
  inferenceMs: number;
}

export interface TrendPoint {
  label: string;
  incoming: number;
  triaged: number;
  resolved: number;
}

export interface DonutSlice {
  label: string;
  percent: number;
  color: string;
  dotClass: string;
}

export interface TimeframeMetrics {
  label: string;
  kpis: {
    totalTickets: number;
    totalDelta: string;
    openTickets: number;
    openDelta: string;
    resolvedTickets: number;
    resolvedRate: string;
    highPriority: number;
    approachingSla: string;
    avgResolution: string;
    aiSpeedup: string;
  };
  trend: TrendPoint[];
  topicsTotalLabel: string;
  categories: DonutSlice[];
  slaMetLabel: string;
  statuses: {
    label: string;
    percent: number;
    color?: string;
    dotClass: string;
  }[];
}

export interface CustomerAccount {
  id: string;
  name: string;
  tier: 'Enterprise' | 'Growth' | 'Scale';
  openTickets: number;
  totalTickets30d: number;
  avgSentiment: number;
  slaCompliance: number;
  primaryTopic: TicketCategory;
  riskStatus: 'Healthy' | 'Watch' | 'At Risk';
}

export interface TeamAgent {
  id: string;
  name: string;
  role: string;
  specialty: TicketCategory;
  resolved30d: number;
  avgHandleTime: string;
  aiAssistAdoption: number;
  csat: number;
}

export interface NexusSettings {
  autoTriageEnabled: boolean;
  confidenceThreshold: number;
  p1SlaMinutes: number;
  p2SlaMinutes: number;
  anonymizePii: boolean;
  webhookEscalation: boolean;
  activeModel: string;
}
