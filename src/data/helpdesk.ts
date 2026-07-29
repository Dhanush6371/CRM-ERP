import type { Ticket, SLA, KnowledgeArticle } from '@/types/erp';
import { pick, randInt, makeDate, fullName, companyNames } from './helpers';

export const tickets: Ticket[] = Array.from({ length: 40 }, (_, i) => ({
  id: `TKT-${String(i + 1).padStart(4, '0')}`,
  number: `TKT-2024-${String(i + 1).padStart(4, '0')}`,
  subject: pick(['Login issue', 'Payment not processing', 'Feature request', 'Bug report', 'Account access', 'Data export request', 'Integration problem', 'Performance issue', 'UI glitch', 'API error'], i),
  customer: pick(companyNames, i),
  priority: pick(['Low', 'Medium', 'High', 'Urgent'] as const, i),
  status: pick(['New', 'In Progress', 'Resolved', 'Closed'] as const, i),
  assignee: fullName(i + 5),
  createdAt: makeDate(randInt(0, 14, i + 1)),
  sla: pick(['2h', '4h', '8h', '24h'], i),
}));

export const slas: SLA[] = Array.from({ length: 6 }, (_, i) => ({
  id: `SLA-${String(i + 1).padStart(4, '0')}`,
  name: pick(['Standard Support', 'Premium Support', 'Enterprise SLA', 'Basic Plan', 'VIP Support', 'Emergency'], i),
  priority: pick(['Low', 'Medium', 'High', 'Urgent'], i),
  responseTime: pick(['2h', '4h', '8h', '24h', '48h'], i),
  resolutionTime: pick(['8h', '24h', '48h', '72h', '7d'], i),
  tickets: randInt(10, 200, i + 1),
  compliance: randInt(75, 99, i + 2),
}));

export const knowledgeArticles: KnowledgeArticle[] = Array.from({ length: 20 }, (_, i) => ({
  id: `KB-${String(i + 1).padStart(4, '0')}`,
  title: pick(['Getting Started Guide', 'How to Reset Password', 'Setting Up Two-Factor Authentication', 'Importing Data', 'Configuring Notifications', 'API Integration Guide', 'Troubleshooting Login Issues', 'Managing User Permissions', 'Customizing Dashboard', 'Exporting Reports', 'Setting Up Webhooks', 'Mobile App Setup', 'Billing & Invoicing', 'Account Deletion', 'Data Backup Guide', 'Security Best Practices', 'Team Management', 'Workflow Automation', 'Email Configuration', 'Performance Optimization'], i),
  category: pick(['Getting Started', 'Account', 'Security', 'Integration', 'Billing', 'Troubleshooting'], i),
  author: fullName(i + 3),
  views: randInt(100, 5000, i + 1),
  helpful: randInt(80, 98, i + 2),
  updatedAt: makeDate(randInt(1, 90, i + 3)),
  status: pick(['Published', 'Draft', 'Archived'] as const, i),
}));
