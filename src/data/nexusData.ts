import {
  CustomerAccount,
  NLPAnalysisResult,
  NexusSettings,
  SupportTicket,
  TeamAgent,
  TicketCategory,
  TicketPriority,
  TicketSentiment,
  TimeframeKey,
  TimeframeMetrics,
} from '../types/nexus';

export const TIMEFRAME_DATA: Record<TimeframeKey, TimeframeMetrics> = {
  '30d': {
    label: 'Last 30 Days',
    kpis: {
      totalTickets: 14892,
      totalDelta: '+12.4% vs last 30d',
      openTickets: 1284,
      openDelta: '-4.2% active backlog',
      resolvedTickets: 13608,
      resolvedRate: '91.4% resolution rate',
      highPriority: 147,
      approachingSla: '18 approaching SLA',
      avgResolution: '2h 18m',
      aiSpeedup: '-24m faster with AI',
    },
    trend: [
      { label: 'Mon', incoming: 290, triaged: 255, resolved: 200 },
      { label: 'Tue', incoming: 405, triaged: 368, resolved: 285 },
      { label: 'Wed', incoming: 355, triaged: 320, resolved: 260 },
      { label: 'Thu', incoming: 525, triaged: 480, resolved: 405 },
      { label: 'Fri', incoming: 460, triaged: 424, resolved: 368 },
      { label: 'Sat', incoming: 630, triaged: 585, resolved: 518 },
      { label: 'Sun', incoming: 575, triaged: 538, resolved: 490 },
      { label: 'Today', incoming: 695, triaged: 660, resolved: 602 },
    ],
    topicsTotalLabel: '14.8k',
    categories: [
      { label: 'Billing', percent: 34, color: '#4CD7F6', dotClass: 'bg-cyan' },
      { label: 'Tech API', percent: 28, color: '#D0BCFF', dotClass: 'bg-violet' },
      { label: 'Auth/SSO', percent: 21, color: '#4F46E5', dotClass: 'bg-primary-container' },
      { label: 'Account', percent: 17, color: '#FFB690', dotClass: 'bg-orange' },
    ],
    slaMetLabel: '91.4%',
    statuses: [
      { label: 'Resolved', percent: 74, color: '#4EDEA3', dotClass: 'bg-success' },
      { label: 'In Progress', percent: 17, color: '#4CD7F6', dotClass: 'bg-cyan' },
      { label: 'Escalated', percent: 9, color: '#FFB690', dotClass: 'bg-orange' },
      { label: 'Reopened', percent: 1.2, dotClass: 'bg-outline' },
    ],
  },
  '7d': {
    label: 'Last 7 Days',
    kpis: {
      totalTickets: 3740,
      totalDelta: '+8.1% vs prev 7d',
      openTickets: 312,
      openDelta: '-6.5% active backlog',
      resolvedTickets: 3428,
      resolvedRate: '92.8% resolution rate',
      highPriority: 39,
      approachingSla: '6 approaching SLA',
      avgResolution: '1h 54m',
      aiSpeedup: '-31m faster with AI',
    },
    trend: [
      { label: 'D-6', incoming: 430, triaged: 400, resolved: 350 },
      { label: 'D-5', incoming: 485, triaged: 452, resolved: 395 },
      { label: 'D-4', incoming: 440, triaged: 412, resolved: 368 },
      { label: 'D-3', incoming: 560, triaged: 525, resolved: 472 },
      { label: 'D-2', incoming: 590, triaged: 558, resolved: 506 },
      { label: 'Yest', incoming: 615, triaged: 584, resolved: 534 },
      { label: 'Am', incoming: 548, triaged: 522, resolved: 480 },
      { label: 'Now', incoming: 672, triaged: 644, resolved: 595 },
    ],
    topicsTotalLabel: '3.7k',
    categories: [
      { label: 'Billing', percent: 31, color: '#4CD7F6', dotClass: 'bg-cyan' },
      { label: 'Tech API', percent: 32, color: '#D0BCFF', dotClass: 'bg-violet' },
      { label: 'Auth/SSO', percent: 23, color: '#4F46E5', dotClass: 'bg-primary-container' },
      { label: 'Account', percent: 14, color: '#FFB690', dotClass: 'bg-orange' },
    ],
    slaMetLabel: '92.8%',
    statuses: [
      { label: 'Resolved', percent: 78, color: '#4EDEA3', dotClass: 'bg-success' },
      { label: 'In Progress', percent: 15, color: '#4CD7F6', dotClass: 'bg-cyan' },
      { label: 'Escalated', percent: 7, color: '#FFB690', dotClass: 'bg-orange' },
      { label: 'Reopened', percent: 0.9, dotClass: 'bg-outline' },
    ],
  },
  '24h': {
    label: 'Last 24 Hours',
    kpis: {
      totalTickets: 695,
      totalDelta: '+4.9% vs yesterday',
      openTickets: 93,
      openDelta: '-9.1% active backlog',
      resolvedTickets: 602,
      resolvedRate: '94.1% resolution rate',
      highPriority: 11,
      approachingSla: '2 approaching SLA',
      avgResolution: '1h 32m',
      aiSpeedup: '-38m faster with AI',
    },
    trend: [
      { label: '00:00', incoming: 210, triaged: 198, resolved: 175 },
      { label: '03:00', incoming: 185, triaged: 176, resolved: 158 },
      { label: '06:00', incoming: 295, triaged: 278, resolved: 245 },
      { label: '09:00', incoming: 540, triaged: 515, resolved: 452 },
      { label: '12:00', incoming: 645, triaged: 618, resolved: 550 },
      { label: '15:00', incoming: 710, triaged: 682, resolved: 618 },
      { label: '18:00', incoming: 590, triaged: 568, resolved: 525 },
      { label: 'Now', incoming: 695, triaged: 660, resolved: 602 },
    ],
    topicsTotalLabel: '695',
    categories: [
      { label: 'Billing', percent: 27, color: '#4CD7F6', dotClass: 'bg-cyan' },
      { label: 'Tech API', percent: 35, color: '#D0BCFF', dotClass: 'bg-violet' },
      { label: 'Auth/SSO', percent: 26, color: '#4F46E5', dotClass: 'bg-primary-container' },
      { label: 'Account', percent: 12, color: '#FFB690', dotClass: 'bg-orange' },
    ],
    slaMetLabel: '94.1%',
    statuses: [
      { label: 'Resolved', percent: 81, color: '#4EDEA3', dotClass: 'bg-success' },
      { label: 'In Progress', percent: 13, color: '#4CD7F6', dotClass: 'bg-cyan' },
      { label: 'Escalated', percent: 6, color: '#FFB690', dotClass: 'bg-orange' },
      { label: 'Reopened', percent: 0.6, dotClass: 'bg-outline' },
    ],
  },
};

export interface PresetSample {
  key: 'sso' | 'billing' | 'praise';
  label: string;
  tone: 'cyan' | 'orange' | 'success';
  text: string;
}

export const PRESET_SAMPLES: PresetSample[] = [
  {
    key: 'sso',
    label: 'SSO Outage',
    tone: 'cyan',
    text: 'Our enterprise SSO integration has been throwing 401 token expired errors for 45 minutes across all EU users. This is blocking our production launch!',
  },
  {
    key: 'billing',
    label: 'Billing Dispute',
    tone: 'orange',
    text: 'We were charged twice on invoice #INV-4920 for our annual Enterprise seat renewal. Please refund the duplicate $4,200 charge immediately.',
  },
  {
    key: 'praise',
    label: 'API Feedback',
    tone: 'success',
    text: 'The new v2 batch NLP endpoint cut our ticket triage latency in half. Quick question: can we increase our burst quota from 500 to 1,000 req/min?',
  },
];

const STOPWORDS = new Set([
  'our',
  'has',
  'been',
  'for',
  'all',
  'this',
  'is',
  'the',
  'we',
  'were',
  'on',
  'to',
  'from',
  'can',
  'in',
  'and',
  'of',
  'a',
  'an',
  'it',
  'are',
  'was',
  'be',
  'with',
  'as',
  'at',
  'by',
  'or',
  'that',
  'please',
  'across',
]);

const LEMMA_MAP: Record<string, string> = {
  throwing: 'throw',
  expired: 'expire',
  errors: 'error',
  minutes: 'minute',
  users: 'user',
  blocking: 'block',
  charged: 'charge',
  charges: 'charge',
  tickets: 'ticket',
  retries: 'retry',
  failing: 'fail',
  failed: 'fail',
  failures: 'fail',
  invoices: 'invoice',
  seats: 'seat',
  requests: 'request',
  endpoints: 'endpoint',
  tokens: 'token',
  integrations: 'integration',
  customers: 'customer',
};

export function analyzeTicketText(
  rawInput: string,
  ticketId = 'NX-LIVE-9014'
): NLPAnalysisResult {
  const rawText = rawInput.trim();
  const cleanedText = rawText
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const words = cleanedText ? cleanedText.split(' ') : [];
  const kept = words.filter((w) => !STOPWORDS.has(w));
  const stopwordsRemoved = Math.max(0, words.length - kept.length);

  const lemmas = Array.from(
    new Set(kept.map((w) => LEMMA_MAP[w] || w))
  ).slice(0, 8);

  const lower = cleanedText;

  // Exact match or strong domain rule classification
  if (
    lower.includes('401 token expired') &&
    lower.includes('enterprise sso')
  ) {
    return {
      ticketId,
      rawText,
      cleanedText,
      tokenCount: words.length,
      stopwordsRemoved,
      lemmas: ['enterprise', 'sso', '401', 'token', 'expire', 'error', 'block', 'production'],
      category: 'Authentication & SSO',
      categoryConfidence: 96.2,
      sentiment: 'Negative',
      polarity: -0.84,
      priorityLabel: 'High (P1)',
      priority: 'High',
      slaTarget: '15m',
      features: [
        { phrase: '"401 token expired"', weight: 0.42, barPercent: 84, tone: 'orange' },
        { phrase: '"blocking production"', weight: 0.31, barPercent: 62, tone: 'violet' },
        { phrase: '"enterprise sso"', weight: 0.19, barPercent: 38, tone: 'cyan' },
      ],
      rationale:
        'High-priority escalation triggered by authentication error codes ("401"), multi-user impact ("all EU users"), and production blocker phrasing.',
      inferenceMs: 18,
    };
  }

  if (
    lower.includes('inv 4920') ||
    (lower.includes('charged twice') && lower.includes('refund'))
  ) {
    return {
      ticketId,
      rawText,
      cleanedText,
      tokenCount: words.length,
      stopwordsRemoved,
      lemmas: ['charge', 'twice', 'invoice', 'annual', 'enterprise', 'refund', 'duplicate'],
      category: 'Billing & Invoices',
      categoryConfidence: 97.4,
      sentiment: 'Negative',
      polarity: -0.71,
      priorityLabel: 'High (P1)',
      priority: 'High',
      slaTarget: '30m',
      features: [
        { phrase: '"charged twice"', weight: 0.46, barPercent: 88, tone: 'orange' },
        { phrase: '"refund duplicate"', weight: 0.34, barPercent: 68, tone: 'violet' },
        { phrase: '"annual invoice"', weight: 0.21, barPercent: 42, tone: 'cyan' },
      ],
      rationale:
        'Billing dispute detected from duplicate charge tokens ("charged twice", "refund", "invoice") with immediate financial urgency.',
      inferenceMs: 16,
    };
  }

  if (
    lower.includes('burst quota') ||
    (lower.includes('batch nlp endpoint') && lower.includes('latency in half'))
  ) {
    return {
      ticketId,
      rawText,
      cleanedText,
      tokenCount: words.length,
      stopwordsRemoved,
      lemmas: ['v2', 'batch', 'nlp', 'endpoint', 'triage', 'quota', 'request'],
      category: 'Technical API',
      categoryConfidence: 93.8,
      sentiment: 'Positive',
      polarity: 0.78,
      priorityLabel: 'Low (P3)',
      priority: 'Low',
      slaTarget: '4h',
      features: [
        { phrase: '"cut latency half"', weight: 0.39, barPercent: 78, tone: 'success' },
        { phrase: '"burst quota"', weight: 0.29, barPercent: 58, tone: 'cyan' },
        { phrase: '"batch endpoint"', weight: 0.22, barPercent: 44, tone: 'violet' },
      ],
      rationale:
        'Positive product feedback paired with a standard API quota expansion inquiry; no service disruption detected.',
      inferenceMs: 15,
    };
  }

  // Dynamic generalized NLP classification
  let category: TicketCategory = 'Technical API';
  let confidence = 91.5;
  if (
    lower.includes('invoice') ||
    lower.includes('refund') ||
    lower.includes('charge') ||
    lower.includes('bill') ||
    lower.includes('payment')
  ) {
    category = 'Billing & Invoices';
    confidence = 94.6;
  } else if (
    lower.includes('sso') ||
    lower.includes('401') ||
    lower.includes('403') ||
    lower.includes('login') ||
    lower.includes('token') ||
    lower.includes('oauth') ||
    lower.includes('saml')
  ) {
    category = 'Authentication & SSO';
    confidence = 95.1;
  } else if (
    lower.includes('soc2') ||
    lower.includes('compliance') ||
    lower.includes('audit') ||
    lower.includes('permission') ||
    lower.includes('role') ||
    lower.includes('security')
  ) {
    category = 'Account & Security';
    confidence = 93.2;
  }

  const negHits = [
    'error',
    'fail',
    'block',
    'outage',
    'down',
    'broken',
    'urgent',
    'crash',
    'duplicate',
    'refund',
    'loop',
    '401',
    '500',
    'timeout',
  ].filter((k) => lower.includes(k));
  const posHits = [
    'great',
    'love',
    'fast',
    'thank',
    'thanks',
    'awesome',
    'helpful',
    'improved',
    'cut',
    'smooth',
  ].filter((k) => lower.includes(k));

  let sentiment: TicketSentiment = 'Neutral';
  let polarity = 0.12;
  if (negHits.length > posHits.length) {
    sentiment = 'Negative';
    polarity = Number((-0.45 - Math.min(0.45, negHits.length * 0.12)).toFixed(2));
  } else if (posHits.length > negHits.length) {
    sentiment = 'Positive';
    polarity = Number((0.48 + Math.min(0.42, posHits.length * 0.14)).toFixed(2));
  }

  const urgentHits = ['outage', 'block', 'production', 'immediately', '401', '500', 'urgent', 'down', 'twice'].filter((k) =>
    lower.includes(k)
  );
  let priority: TicketPriority = 'Medium';
  let priorityLabel = 'Medium (P2)';
  let slaTarget = '2h';
  if (urgentHits.length >= 1 || (sentiment === 'Negative' && negHits.length >= 2)) {
    priority = 'High';
    priorityLabel = 'High (P1)';
    slaTarget = '15m';
  } else if (sentiment === 'Positive') {
    priority = 'Low';
    priorityLabel = 'Low (P3)';
    slaTarget = '4h';
  }

  const featureKeywords = [...urgentHits, ...negHits, ...posHits, ...lemmas].filter(
    (v, i, a) => Boolean(v) && a.indexOf(v) === i
  );
  const top3 = featureKeywords.slice(0, 3);
  while (top3.length < 3) {
    top3.push(lemmas[top3.length] || 'support');
  }

  const features = [
    {
      phrase: `"${top3[0]}"`,
      weight: 0.38,
      barPercent: 76,
      tone: (priority === 'High' ? 'orange' : sentiment === 'Positive' ? 'success' : 'cyan') as
        | 'orange'
        | 'success'
        | 'cyan',
    },
    {
      phrase: `"${top3[1]}"`,
      weight: 0.27,
      barPercent: 54,
      tone: 'violet' as const,
    },
    {
      phrase: `"${top3[2]}"`,
      weight: 0.16,
      barPercent: 32,
      tone: 'cyan' as const,
    },
  ];

  const rationale =
    priority === 'High'
      ? `Escalated to P1 based on severity indicators (${top3.slice(0, 2).map((k) => `"${k}"`).join(', ')}) and ${sentiment.toLowerCase()} polarity.`
      : sentiment === 'Positive'
      ? `Classified as ${category} with positive customer sentiment; routed to standard P3 queue (${slaTarget} SLA).`
      : `Classified into ${category} from tokenized keywords (${top3.slice(0, 2).map((k) => `"${k}"`).join(', ')}) with ${confidence}% confidence.`;

  return {
    ticketId,
    rawText,
    cleanedText: cleanedText || 'empty input',
    tokenCount: words.length,
    stopwordsRemoved,
    lemmas,
    category,
    categoryConfidence: confidence,
    sentiment,
    polarity,
    priorityLabel,
    priority,
    slaTarget,
    features,
    rationale,
    inferenceMs: 17 + (words.length % 5),
  };
}

export const INITIAL_TICKETS: SupportTicket[] = [
  {
    id: 'NX-8492',
    subject: 'Enterprise SSO token refresh loop',
    customer: 'Northstar Cloud Corp',
    message:
      'Our enterprise SSO integration has been throwing 401 token expired errors for 45 minutes across all EU users. This is blocking our production launch!',
    category: 'Authentication & SSO',
    sentiment: 'Negative',
    priority: 'High',
    confidence: 96.2,
    status: 'Open',
    updatedAgo: '4m ago',
    slaTarget: '15m',
    assignee: 'Maya Lin',
  },
  {
    id: 'NX-8491',
    subject: 'Duplicate invoice charge on Pro annual plan',
    customer: 'Helios Logistics Ltd',
    message:
      'We were charged twice on invoice #INV-4920 for our annual Enterprise seat renewal. Please refund the duplicate $4,200 charge immediately.',
    category: 'Billing & Invoices',
    sentiment: 'Negative',
    priority: 'High',
    confidence: 94.8,
    status: 'In Progress',
    updatedAgo: '11m ago',
    slaTarget: '30m',
    assignee: 'Devon Brooks',
  },
  {
    id: 'NX-8490',
    subject: 'Webhook retry exponential backoff configuration',
    customer: 'Kestrel Data Systems',
    message:
      'Looking to tune our webhook retry exponential backoff schedule for downstream ingestion endpoints during maintenance windows.',
    category: 'Technical API',
    sentiment: 'Neutral',
    priority: 'Medium',
    confidence: 91.5,
    status: 'Resolved',
    updatedAgo: '28m ago',
    slaTarget: '2h',
    assignee: 'Sora Takahashi',
  },
  {
    id: 'NX-8489',
    subject: 'SOC2 Type II compliance report request',
    customer: 'Vanguard FinTech',
    message:
      'Thank you for the quick security review last week! Could you share the latest SOC2 Type II attestation package for our annual vendor audit?',
    category: 'Account & Security',
    sentiment: 'Positive',
    priority: 'Low',
    confidence: 98.1,
    status: 'Resolved',
    updatedAgo: '42m ago',
    slaTarget: '4h',
    assignee: 'Elena Rostova',
  },
  {
    id: 'NX-8488',
    subject: 'SAML IdP certificate rotation failure in US-West',
    customer: 'Aether Robotics',
    message:
      'After uploading the new X.509 certificate in the SAML portal, all US-West engineers receive an invalid assertion signature error.',
    category: 'Authentication & SSO',
    sentiment: 'Negative',
    priority: 'High',
    confidence: 95.7,
    status: 'Open',
    updatedAgo: '53m ago',
    slaTarget: '15m',
    assignee: 'Maya Lin',
  },
  {
    id: 'NX-8487',
    subject: 'Rate limit 429 burst spikes on /v2/classify',
    customer: 'Meridian Analytics',
    message:
      'Our batch pipeline hit 429 rate limit responses during peak morning sync. Need guidance on burst headers and quota upgrade.',
    category: 'Technical API',
    sentiment: 'Negative',
    priority: 'Medium',
    confidence: 92.4,
    status: 'In Progress',
    updatedAgo: '1h ago',
    slaTarget: '2h',
    assignee: 'Sora Takahashi',
  },
  {
    id: 'NX-8486',
    subject: 'PO number missing on March enterprise statement',
    customer: 'Cobalt BioLabs',
    message:
      'Could your billing team regenerate our March PDF statement to include PO-88412 for our procurement system?',
    category: 'Billing & Invoices',
    sentiment: 'Neutral',
    priority: 'Low',
    confidence: 96.9,
    status: 'Resolved',
    updatedAgo: '2h ago',
    slaTarget: '4h',
    assignee: 'Devon Brooks',
  },
  {
    id: 'NX-8485',
    subject: 'Batch NLP endpoint cut triage latency in half',
    customer: 'Lumen Commerce',
    message:
      'The new v2 batch NLP endpoint cut our ticket triage latency in half. Quick question: can we increase our burst quota from 500 to 1,000 req/min?',
    category: 'Technical API',
    sentiment: 'Positive',
    priority: 'Low',
    confidence: 93.8,
    status: 'Resolved',
    updatedAgo: '3h ago',
    slaTarget: '4h',
    assignee: 'Sora Takahashi',
  },
];

export const CUSTOMER_ACCOUNTS: CustomerAccount[] = [
  {
    id: 'CUST-101',
    name: 'Northstar Cloud Corp',
    tier: 'Enterprise',
    openTickets: 7,
    totalTickets30d: 142,
    avgSentiment: -0.42,
    slaCompliance: 94.1,
    primaryTopic: 'Authentication & SSO',
    riskStatus: 'At Risk',
  },
  {
    id: 'CUST-102',
    name: 'Helios Logistics Ltd',
    tier: 'Enterprise',
    openTickets: 4,
    totalTickets30d: 98,
    avgSentiment: -0.28,
    slaCompliance: 91.8,
    primaryTopic: 'Billing & Invoices',
    riskStatus: 'Watch',
  },
  {
    id: 'CUST-103',
    name: 'Kestrel Data Systems',
    tier: 'Scale',
    openTickets: 2,
    totalTickets30d: 64,
    avgSentiment: 0.18,
    slaCompliance: 97.4,
    primaryTopic: 'Technical API',
    riskStatus: 'Healthy',
  },
  {
    id: 'CUST-104',
    name: 'Vanguard FinTech',
    tier: 'Enterprise',
    openTickets: 1,
    totalTickets30d: 53,
    avgSentiment: 0.64,
    slaCompliance: 99.2,
    primaryTopic: 'Account & Security',
    riskStatus: 'Healthy',
  },
  {
    id: 'CUST-105',
    name: 'Aether Robotics',
    tier: 'Enterprise',
    openTickets: 5,
    totalTickets30d: 89,
    avgSentiment: -0.35,
    slaCompliance: 89.6,
    primaryTopic: 'Authentication & SSO',
    riskStatus: 'At Risk',
  },
  {
    id: 'CUST-106',
    name: 'Lumen Commerce',
    tier: 'Growth',
    openTickets: 1,
    totalTickets30d: 41,
    avgSentiment: 0.72,
    slaCompliance: 98.5,
    primaryTopic: 'Technical API',
    riskStatus: 'Healthy',
  },
];

export const TEAM_AGENTS: TeamAgent[] = [
  {
    id: 'AG-01',
    name: 'Maya Lin',
    role: 'Principal Auth & Identity Engineer',
    specialty: 'Authentication & SSO',
    resolved30d: 412,
    avgHandleTime: '1h 42m',
    aiAssistAdoption: 96,
    csat: 4.9,
  },
  {
    id: 'AG-02',
    name: 'Sora Takahashi',
    role: 'Staff API Reliability Specialist',
    specialty: 'Technical API',
    resolved30d: 389,
    avgHandleTime: '1h 58m',
    aiAssistAdoption: 94,
    csat: 4.8,
  },
  {
    id: 'AG-03',
    name: 'Devon Brooks',
    role: 'Senior Billing Operations Lead',
    specialty: 'Billing & Invoices',
    resolved30d: 356,
    avgHandleTime: '2h 11m',
    aiAssistAdoption: 91,
    csat: 4.7,
  },
  {
    id: 'AG-04',
    name: 'Elena Rostova',
    role: 'Enterprise Security & Compliance Lead',
    specialty: 'Account & Security',
    resolved30d: 298,
    avgHandleTime: '2h 24m',
    aiAssistAdoption: 89,
    csat: 4.9,
  },
];

export const DEFAULT_SETTINGS: NexusSettings = {
  autoTriageEnabled: true,
  confidenceThreshold: 85,
  p1SlaMinutes: 15,
  p2SlaMinutes: 120,
  anonymizePii: true,
  webhookEscalation: true,
  activeModel: 'nexus-roberta-support-v4.2',
};
