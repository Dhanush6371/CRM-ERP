import type { AIAgent, Conversation, PromptTemplate, AIAnalytics, ChatMessage } from '../types';

const avatarColors = [
  'bg-primary', 'bg-success', 'bg-warning', 'bg-chart-4', 'bg-chart-5',
  'bg-destructive', 'bg-chart-2', 'bg-chart-3',
];

function makeAvatar(seed: string): string {
  return `https://api.dicebear.com/7.x/initials/svg?seed=${seed}&backgroundColor=2563eb,059669,d97706,7c3aed,dc2626,db2777&textColor=ffffff`;
}

export const mockAgents: AIAgent[] = [
  { id: 'agent-exec', name: 'Executive Agent', description: 'Strategic decision support, KPI monitoring, and executive reporting.', status: 'Running', avatar: makeAvatar('EX'), color: avatarColors[0], category: 'Executive', tasksCompleted: 142, avgResponseTime: '0.8s', model: 'GPT-4 Turbo', lastActive: '2m ago', capabilities: ['Strategic Analysis', 'KPI Reporting', 'Decision Support'] },
  { id: 'agent-sales', name: 'Sales Agent', description: 'Pipeline management, lead scoring, and sales forecast generation.', status: 'Running', avatar: makeAvatar('SA'), color: avatarColors[1], category: 'Sales', tasksCompleted: 318, avgResponseTime: '1.2s', model: 'GPT-4 Turbo', lastActive: '5m ago', capabilities: ['Lead Scoring', 'Forecasting', 'Pipeline Analysis'] },
  { id: 'agent-crm', name: 'CRM Agent', description: 'Customer relationship insights, contact enrichment, and follow-up automation.', status: 'Running', avatar: makeAvatar('CR'), color: avatarColors[1], category: 'Sales', tasksCompleted: 256, avgResponseTime: '0.9s', model: 'GPT-4 Turbo', lastActive: '1m ago', capabilities: ['Customer Insights', 'Contact Enrichment', 'Follow-up Automation'] },
  { id: 'agent-inventory', name: 'Inventory Agent', description: 'Stock monitoring, reorder alerts, and supply chain optimization.', status: 'Running', avatar: makeAvatar('IN'), color: avatarColors[2], category: 'Inventory', tasksCompleted: 198, avgResponseTime: '1.1s', model: 'GPT-4 Turbo', lastActive: '3m ago', capabilities: ['Stock Monitoring', 'Reorder Alerts', 'Supply Chain Optimization'] },
  { id: 'agent-accounting', name: 'Accounting Agent', description: 'Invoice processing, expense categorization, and financial reconciliation.', status: 'Idle', avatar: makeAvatar('AC'), color: avatarColors[3], category: 'Finance', tasksCompleted: 174, avgResponseTime: '1.5s', model: 'GPT-4 Turbo', lastActive: '15m ago', capabilities: ['Invoice Processing', 'Expense Categorization', 'Reconciliation'] },
  { id: 'agent-finance', name: 'Finance Agent', description: 'Cash flow analysis, budget forecasting, and financial risk assessment.', status: 'Running', avatar: makeAvatar('FI'), color: avatarColors[3], category: 'Finance', tasksCompleted: 132, avgResponseTime: '1.8s', model: 'GPT-4 Turbo', lastActive: '8m ago', capabilities: ['Cash Flow Analysis', 'Budget Forecasting', 'Risk Assessment'] },
  { id: 'agent-hr', name: 'HR Agent', description: 'Employee onboarding, policy queries, and leave management automation.', status: 'Running', avatar: makeAvatar('HR'), color: avatarColors[4], category: 'HR', tasksCompleted: 221, avgResponseTime: '1.0s', model: 'GPT-4 Turbo', lastActive: '4m ago', capabilities: ['Onboarding', 'Policy Q&A', 'Leave Management'] },
  { id: 'agent-recruitment', name: 'Recruitment Agent', description: 'Resume screening, job description generation, and candidate matching.', status: 'Idle', avatar: makeAvatar('RE'), color: avatarColors[4], category: 'HR', tasksCompleted: 89, avgResponseTime: '2.1s', model: 'GPT-4 Turbo', lastActive: '20m ago', capabilities: ['Resume Screening', 'Job Descriptions', 'Candidate Matching'] },
  { id: 'agent-manufacturing', name: 'Manufacturing Agent', description: 'Production scheduling, BOM optimization, and quality control insights.', status: 'Running', avatar: makeAvatar('MF'), color: avatarColors[5], category: 'Manufacturing', tasksCompleted: 156, avgResponseTime: '1.3s', model: 'GPT-4 Turbo', lastActive: '6m ago', capabilities: ['Production Scheduling', 'BOM Optimization', 'Quality Control'] },
  { id: 'agent-purchase', name: 'Purchase Agent', description: 'Vendor comparison, RFQ generation, and procurement optimization.', status: 'Idle', avatar: makeAvatar('PU'), color: avatarColors[2], category: 'Purchasing', tasksCompleted: 112, avgResponseTime: '1.4s', model: 'GPT-4 Turbo', lastActive: '12m ago', capabilities: ['Vendor Comparison', 'RFQ Generation', 'Procurement Optimization'] },
  { id: 'agent-marketing', name: 'Marketing Agent', description: 'Campaign optimization, content generation, and audience segmentation.', status: 'Running', avatar: makeAvatar('MK'), color: avatarColors[6], category: 'Marketing', tasksCompleted: 203, avgResponseTime: '1.1s', model: 'GPT-4 Turbo', lastActive: '7m ago', capabilities: ['Campaign Optimization', 'Content Generation', 'Audience Segmentation'] },
  { id: 'agent-helpdesk', name: 'Helpdesk Agent', description: 'Ticket routing, response suggestions, and knowledge base queries.', status: 'Running', avatar: makeAvatar('HD'), color: avatarColors[7], category: 'Support', tasksCompleted: 287, avgResponseTime: '0.7s', model: 'GPT-4 Turbo', lastActive: '1m ago', capabilities: ['Ticket Routing', 'Response Suggestions', 'KB Queries'] },
  { id: 'agent-website', name: 'Website Agent', description: 'SEO analysis, content suggestions, and landing page optimization.', status: 'Idle', avatar: makeAvatar('WB'), color: avatarColors[6], category: 'Website', tasksCompleted: 76, avgResponseTime: '1.6s', model: 'GPT-4 Turbo', lastActive: '25m ago', capabilities: ['SEO Analysis', 'Content Suggestions', 'Landing Page Optimization'] },
  { id: 'agent-document', name: 'Document Agent', description: 'Document summarization, classification, and intelligent search.', status: 'Running', avatar: makeAvatar('DC'), color: avatarColors[7], category: 'Documents', tasksCompleted: 145, avgResponseTime: '0.9s', model: 'GPT-4 Turbo', lastActive: '3m ago', capabilities: ['Summarization', 'Classification', 'Intelligent Search'] },
  { id: 'agent-analytics', name: 'Analytics Agent', description: 'Data analysis, trend detection, and automated report generation.', status: 'Running', avatar: makeAvatar('AN'), color: avatarColors[0], category: 'Analytics', tasksCompleted: 234, avgResponseTime: '1.2s', model: 'GPT-4 Turbo', lastActive: '2m ago', capabilities: ['Data Analysis', 'Trend Detection', 'Report Generation'] },
  { id: 'agent-meeting', name: 'Meeting Agent', description: 'Meeting scheduling, agenda creation, and action item extraction.', status: 'Idle', avatar: makeAvatar('MT'), color: avatarColors[1], category: 'Productivity', tasksCompleted: 98, avgResponseTime: '0.6s', model: 'GPT-4 Turbo', lastActive: '18m ago', capabilities: ['Scheduling', 'Agenda Creation', 'Action Items'] },
  { id: 'agent-email', name: 'Email Agent', description: 'Email drafting, response suggestions, and inbox prioritization.', status: 'Running', avatar: makeAvatar('EM'), color: avatarColors[6], category: 'Productivity', tasksCompleted: 312, avgResponseTime: '0.5s', model: 'GPT-4 Turbo', lastActive: '1m ago', capabilities: ['Email Drafting', 'Response Suggestions', 'Inbox Prioritization'] },
  { id: 'agent-workflow', name: 'Workflow Agent', description: 'Process automation, task routing, and workflow optimization.', status: 'Offline', avatar: makeAvatar('WF'), color: avatarColors[5], category: 'Automation', tasksCompleted: 167, avgResponseTime: '1.9s', model: 'GPT-4 Turbo', lastActive: '2h ago', capabilities: ['Process Automation', 'Task Routing', 'Workflow Optimization'] },
];

const now = Date.now();
function ts(minutesAgo: number): string {
  return new Date(now - minutesAgo * 60000).toISOString();
}

export const mockConversations: Conversation[] = [
  {
    id: 'conv-1', title: 'Q4 Sales Performance Review', agentId: 'agent-sales', agentName: 'Sales Agent', agentAvatar: makeAvatar('SA'),
    pinned: true, lastMessage: 'Q4 revenue reached $1.12M, up 24% YoY...', timestamp: ts(5), unread: 0,
    messages: [
      { id: 'm1', role: 'user', content: 'Generate a Q4 sales performance summary', timestamp: ts(8) },
      { id: 'm2', role: 'assistant', content: '## Q4 2024 Sales Performance Summary\n\n**Total Revenue:** $1.12M (+24% YoY)\n**Deals Won:** 52\n**Win Rate:** 68%\n**Top Performer:** Sam Carter ($312k)\n\n### Key Highlights\n- Product sales drove 62% of revenue\n- Enterprise deals increased by 35%\n- Average deal size grew to $21,500\n\n### Recommendations\n1. Focus on upselling to existing enterprise clients\n2. Increase pipeline coverage to 3x quota\n3. Prioritize the 12 deals in negotiation stage', timestamp: ts(7), type: 'text', meta: { agent: 'Sales Agent', tokens: 245, responseTime: '1.2s' } },
      { id: 'm3', role: 'user', content: 'Which region performed best?', timestamp: ts(5) },
      { id: 'm4', role: 'assistant', content: 'The **West Coast** region led Q4 with $486K in revenue (43% of total), followed by:\n\n| Region | Revenue | Growth |\n|--------|---------|--------|\n| West Coast | $486K | +31% |\n| East Coast | $312K | +18% |\n| Central | $198K | +12% |\n| International | $124K | +45% |\n\nInternational showed the highest growth rate at 45%, though from a smaller base.', timestamp: ts(4), type: 'table', meta: { agent: 'Sales Agent', tokens: 198, responseTime: '1.1s' } },
    ],
  },
  {
    id: 'conv-2', title: 'Inventory Reorder Analysis', agentId: 'agent-inventory', agentName: 'Inventory Agent', agentAvatar: makeAvatar('IN'),
    pinned: true, lastMessage: '4 products are below reorder threshold...', timestamp: ts(35), unread: 2,
    messages: [
      { id: 'm1', role: 'user', content: 'Find low stock products', timestamp: ts(38) },
      { id: 'm2', role: 'assistant', content: 'I found **4 products** below reorder threshold:\n\n1. **Wireless Mouse** — 12 pcs (reorder at 50)\n2. **USB-C Hub** — 8 pcs (reorder at 30)\n3. **Ink Cartridge Set** — 5 pcs (reorder at 20)\n4. **Surge Protector** — 3 pcs (reorder at 15)\n\nShall I create purchase orders for these items?', timestamp: ts(37), type: 'text', meta: { agent: 'Inventory Agent', tokens: 156, responseTime: '1.1s' } },
    ],
  },
  {
    id: 'conv-3', title: 'Overdue Invoice Report', agentId: 'agent-accounting', agentName: 'Accounting Agent', agentAvatar: makeAvatar('AC'),
    pinned: false, lastMessage: '7 overdue invoices totaling $124,500...', timestamp: ts(120), unread: 0,
    messages: [
      { id: 'm1', role: 'user', content: 'Show overdue invoices', timestamp: ts(122) },
      { id: 'm2', role: 'assistant', content: 'I found **7 overdue invoices** totaling **$124,500**:\n\n- INV-2024-0008 — Globex Inc — $18,500 (23 days overdue)\n- INV-2024-0012 — Acme Corp — $22,000 (15 days overdue)\n- INV-2024-0019 — Stark Industries — $15,000 (10 days overdue)\n- INV-2024-0024 — Wayne Enterprises — $12,000 (7 days overdue)\n\nWould you like me to draft reminder emails for these clients?', timestamp: ts(121), type: 'text', meta: { agent: 'Accounting Agent', tokens: 189, responseTime: '1.5s' } },
    ],
  },
  {
    id: 'conv-4', title: 'Marketing Campaign Optimization', agentId: 'agent-marketing', agentName: 'Marketing Agent', agentAvatar: makeAvatar('MK'),
    pinned: false, lastMessage: 'Email campaign open rate can be improved by 15%...', timestamp: ts(240), unread: 0,
    messages: [
      { id: 'm1', role: 'user', content: 'How can I improve email campaign performance?', timestamp: ts(242) },
      { id: 'm2', role: 'assistant', content: 'Based on your last 5 campaigns, here are my recommendations:\n\n1. **Optimize send times** — Best engagement is Tue-Thu 10am\n2. **A/B test subject lines** — Personalized subjects get 22% higher open rates\n3. **Segment audiences** — Your VIP segment opens 3x more than generic\n4. **Reduce frequency** — 2 emails/week outperforms daily\n\nProjected impact: +15% open rate, +8% click-through rate.', timestamp: ts(241), type: 'text', meta: { agent: 'Marketing Agent', tokens: 234, responseTime: '1.1s' } },
    ],
  },
  {
    id: 'conv-5', title: 'Employee Onboarding Plan', agentId: 'agent-hr', agentName: 'HR Agent', agentAvatar: makeAvatar('HR'),
    pinned: false, lastMessage: 'I created a 30-60-90 day onboarding plan...', timestamp: ts(360), unread: 0,
    messages: [
      { id: 'm1', role: 'user', content: 'Create an onboarding plan for a new software engineer', timestamp: ts(362) },
      { id: 'm2', role: 'assistant', content: '## 30-60-90 Day Onboarding Plan\n\n### First 30 Days — Orientation\n- Week 1: System access, team intros, company overview\n- Week 2: Codebase walkthrough, dev environment setup\n- Week 3-4: First bug fixes, shadow senior engineers\n\n### Days 31-60 — Integration\n- Take ownership of small features\n- Participate in code reviews\n- Attend architecture sessions\n\n### Days 61-90 — Contribution\n- Lead a small project\n- Mentor incoming team members\n- Present at team demo', timestamp: ts(361), type: 'text', meta: { agent: 'HR Agent', tokens: 278, responseTime: '1.0s' } },
    ],
  },
  {
    id: 'conv-6', title: 'Project Status Summary', agentId: 'agent-analytics', agentName: 'Analytics Agent', agentAvatar: makeAvatar('AN'),
    pinned: false, lastMessage: '12 active projects, 4 at risk of delay...', timestamp: ts(480), unread: 0,
    messages: [
      { id: 'm1', role: 'user', content: 'Summarize project status', timestamp: ts(482) },
      { id: 'm2', role: 'assistant', content: '## Project Portfolio Summary\n\n**12 active projects** across 6 departments:\n\n- **On Track:** 6 projects (50%)\n- **At Risk:** 4 projects (33%)\n- **Delayed:** 2 projects (17%)\n\nTotal budget: $3.2M | Spent: $1.8M (56%)\n\n### At-Risk Projects\n1. Website Redesign — 15% behind schedule\n2. Mobile App Launch — Resource constraints\n3. Data Migration — Dependency delays\n4. Security Audit — Awaiting vendor', timestamp: ts(481), type: 'text', meta: { agent: 'Analytics Agent', tokens: 312, responseTime: '1.2s' } },
    ],
  },
];

export const mockPrompts: PromptTemplate[] = [
  { id: 'p1', title: 'Generate Sales Report', description: 'Create a comprehensive sales performance report with KPIs and trends.', category: 'Sales', prompt: 'Generate a detailed sales report for the last quarter including revenue, win rate, top performers, and growth analysis.', icon: 'BarChart3', favorite: true, uses: 142, author: 'System', tags: ['report', 'sales', 'quarterly'] },
  { id: 'p2', title: 'Summarize Customer', description: 'Get a complete customer profile with history, deals, and recommendations.', category: 'Sales', prompt: 'Summarize customer {customer_name} including their purchase history, open deals, communication log, and recommended next actions.', icon: 'User', favorite: true, uses: 98, author: 'System', tags: ['customer', 'summary', 'crm'] },
  { id: 'p3', title: 'Weekly Finance Summary', description: 'Generate a weekly financial overview with cash flow and expenses.', category: 'Finance', prompt: 'Create a weekly finance summary showing cash inflow/outflow, top expenses, pending invoices, and budget status.', icon: 'Calculator', favorite: false, uses: 76, author: 'System', tags: ['finance', 'weekly', 'cashflow'] },
  { id: 'p4', title: 'Inventory Status', description: 'Check inventory levels, identify low stock, and suggest reorders.', category: 'Inventory', prompt: 'Analyze current inventory levels across all warehouses. Identify products below reorder threshold and suggest purchase quantities.', icon: 'Package', favorite: true, uses: 124, author: 'System', tags: ['inventory', 'reorder', 'stock'] },
  { id: 'p5', title: 'Generate Invoice Email', description: 'Draft a professional invoice email with payment details.', category: 'Finance', prompt: 'Draft a professional email to {customer_name} regarding invoice {invoice_number} for {amount}. Include payment instructions and due date.', icon: 'Mail', favorite: false, uses: 87, author: 'System', tags: ['email', 'invoice', 'billing'] },
  { id: 'p6', title: 'Create Job Description', description: 'Generate a complete job posting with requirements and responsibilities.', category: 'HR', prompt: 'Create a detailed job description for a {position} in the {department} department. Include responsibilities, requirements, qualifications, and benefits.', icon: 'Briefcase', favorite: false, uses: 54, author: 'System', tags: ['hr', 'hiring', 'job'] },
  { id: 'p7', title: 'Summarize Project', description: 'Get a project overview with progress, risks, and next steps.', category: 'Projects', prompt: 'Summarize project {project_name} including current progress, budget utilization, team allocation, identified risks, and recommended actions.', icon: 'FolderKanban', favorite: false, uses: 61, author: 'System', tags: ['project', 'summary', 'progress'] },
  { id: 'p8', title: 'Campaign Performance Analysis', description: 'Analyze marketing campaign metrics and suggest improvements.', category: 'Marketing', prompt: 'Analyze the performance of campaign {campaign_name}. Compare reach, engagement, and conversion against targets. Suggest optimizations.', icon: 'Megaphone', favorite: false, uses: 43, author: 'System', tags: ['marketing', 'campaign', 'analysis'] },
  { id: 'p9', title: 'Ticket Response Draft', description: 'Generate a professional support ticket response.', category: 'Support', prompt: 'Draft a professional response to support ticket {ticket_number} about {issue}. Include troubleshooting steps and estimated resolution time.', icon: 'LifeBuoy', favorite: false, uses: 92, author: 'System', tags: ['support', 'ticket', 'response'] },
  { id: 'p10', title: 'SEO Optimization Plan', description: 'Analyze page SEO and generate improvement recommendations.', category: 'Website', prompt: 'Analyze the SEO performance of {page_url}. Identify meta tag issues, content gaps, and keyword opportunities. Generate an optimization plan.', icon: 'Search', favorite: false, uses: 34, author: 'System', tags: ['seo', 'website', 'optimization'] },
  { id: 'p11', title: 'Manufacturing Schedule', description: 'Optimize production schedule based on orders and capacity.', category: 'Manufacturing', prompt: 'Review pending manufacturing orders and current work center capacity. Suggest an optimized production schedule for the next 2 weeks.', icon: 'Factory', favorite: false, uses: 38, author: 'System', tags: ['manufacturing', 'scheduling', 'production'] },
  { id: 'p12', title: 'Vendor Comparison', description: 'Compare vendors based on pricing, rating, and delivery performance.', category: 'Purchasing', prompt: 'Compare vendors for {product_category} based on pricing, delivery time, quality rating, and total order history. Recommend the best option.', icon: 'Truck', favorite: false, uses: 29, author: 'System', tags: ['purchasing', 'vendor', 'comparison'] },
];

export const mockAnalytics: AIAnalytics = {
  totalAgents: 18,
  activeAgents: 11,
  runningTasks: 7,
  completedTasks: 2820,
  todayConversations: 34,
  aiUsage: 87,
  savedPrompts: 12,
  automationSuccess: 94,
  estimatedTimeSaved: '1,240 hours',
  avgResponseTime: '1.1s',
  agentUsage: [
    { agent: 'Email Agent', uses: 312 },
    { agent: 'Sales Agent', uses: 318 },
    { agent: 'Helpdesk Agent', uses: 287 },
    { agent: 'Analytics Agent', uses: 234 },
    { agent: 'HR Agent', uses: 221 },
    { agent: 'Inventory Agent', uses: 198 },
    { agent: 'Manufacturing Agent', uses: 156 },
    { agent: 'Document Agent', uses: 145 },
  ],
  taskCompletion: [
    { week: 'W1', completed: 320, pending: 45 },
    { week: 'W2', completed: 410, pending: 38 },
    { week: 'W3', completed: 380, pending: 52 },
    { week: 'W4', completed: 490, pending: 30 },
    { week: 'W5', completed: 520, pending: 28 },
    { week: 'W6', completed: 480, pending: 35 },
    { week: 'W7', completed: 550, pending: 22 },
  ],
  conversationsTrend: [
    { day: 'Mon', count: 28 }, { day: 'Tue', count: 34 }, { day: 'Wed', count: 31 },
    { day: 'Thu', count: 42 }, { day: 'Fri', count: 38 }, { day: 'Sat', count: 12 },
    { day: 'Sun', count: 8 },
  ],
  promptUsage: [
    { category: 'Sales', count: 240, color: 'hsl(142 71% 45%)' },
    { category: 'Finance', count: 163, color: 'hsl(38 92% 50%)' },
    { category: 'Inventory', count: 124, color: 'hsl(221 83% 53%)' },
    { category: 'HR', count: 115, color: 'hsl(280 65% 60%)' },
    { category: 'Marketing', count: 87, color: 'hsl(340 75% 55%)' },
    { category: 'Projects', count: 61, color: 'hsl(200 80% 50%)' },
  ],
  agentPerformance: [
    { agent: 'Email', score: 98, tasks: 312 },
    { agent: 'Sales', score: 95, tasks: 318 },
    { agent: 'Helpdesk', score: 97, tasks: 287 },
    { agent: 'Analytics', score: 92, tasks: 234 },
    { agent: 'HR', score: 94, tasks: 221 },
    { agent: 'Inventory', score: 91, tasks: 198 },
    { agent: 'Marketing', score: 89, tasks: 203 },
    { agent: 'Document', score: 93, tasks: 145 },
  ],
  recentActivity: [
    { id: 'a1', agent: 'Sales Agent', agentAvatar: makeAvatar('SA'), action: 'Generated Q4 sales report', target: 'Sales Dashboard', timestamp: ts(5) },
    { id: 'a2', agent: 'Inventory Agent', agentAvatar: makeAvatar('IN'), action: 'Identified 4 low-stock products', target: 'Inventory Module', timestamp: ts(12) },
    { id: 'a3', agent: 'Email Agent', agentAvatar: makeAvatar('EM'), action: 'Drafted 8 customer follow-up emails', target: 'Email Module', timestamp: ts(18) },
    { id: 'a4', agent: 'HR Agent', agentAvatar: makeAvatar('HR'), action: 'Created onboarding plan for new hire', target: 'HR Module', timestamp: ts(25) },
    { id: 'a5', agent: 'Analytics Agent', agentAvatar: makeAvatar('AN'), action: 'Generated project portfolio summary', target: 'Projects Module', timestamp: ts(40) },
    { id: 'a6', agent: 'Accounting Agent', agentAvatar: makeAvatar('AC'), action: 'Processed 12 expense reports', target: 'Accounting Module', timestamp: ts(55) },
  ],
};

export const mockResponseMap: Record<string, string> = {
  'generate sales report': '## Sales Performance Report\n\n**Revenue:** $8.2M (+18.5% YoY)\n**Orders:** 1,248 (+12.3%)\n**Avg Order Value:** $6,570\n\n### Top Products\n| Product | Revenue | Units |\n|---------|---------|-------|\n| Laptop Pro 15 | $1.2M | 1,200 |\n| 4K Monitor | $890K | 890 |\n| Office Chair | $620K | 1,500 |\n\n### Regional Performance\n- West Coast: 43% of revenue\n- East Coast: 28% of revenue\n- International: 11% of revenue (+45% growth)',
  'summarize customer': '## Customer Summary\n\n**Name:** Acme Corp\n**Status:** Active Customer\n**Lifetime Value:** $245,000\n**Open Deals:** 3 ($85,000 total)\n**Last Contact:** 5 days ago\n\n### Purchase History\n- 3 annual licenses ($45K/yr)\n- Platform upgrade ($28K)\n- Pilot program ($15K)\n\n### Recommended Actions\n1. Schedule quarterly review\n2. Propose enterprise expansion\n3. Send renewal reminder (due in 45 days)',
  'find low stock': 'I found **4 products** below reorder threshold:\n\n1. **Wireless Mouse** — 12 pcs (reorder at 50)\n2. **USB-C Hub** — 8 pcs (reorder at 30)\n3. **Ink Cartridge Set** — 5 pcs (reorder at 20)\n4. **Surge Protector** — 3 pcs (reorder at 15)\n\nEstimated reorder cost: $4,200. Shall I create purchase orders?',
  'explain invoice': '## Invoice INV-2024-0008\n\n**Customer:** Globex Inc\n**Amount:** $18,500\n**Status:** Overdue (23 days)\n**Due Date:** Dec 15, 2024\n\n### Line Items\n- Enterprise License (50 seats): $15,000\n- Premium Support: $2,500\n- Implementation: $1,000\n\n### Action Needed\nThis invoice is 23 days overdue. I recommend:\n1. Send a payment reminder email\n2. Call the primary contact\n3. Escalate to finance manager if no response in 7 days',
  'create job description': '## Job Description: Senior Software Engineer\n\n### Overview\nWe are seeking a Senior Software Engineer to join our Engineering team.\n\n### Responsibilities\n- Design and develop scalable web applications\n- Lead technical discussions and mentor junior engineers\n- Participate in code reviews and ensure quality standards\n- Collaborate with product and design teams\n\n### Requirements\n- 5+ years of software engineering experience\n- Expert knowledge of TypeScript and React\n- Experience with cloud platforms (AWS/GCP)\n- Strong understanding of system design\n\n### Benefits\n- Competitive salary ($140K-$180K)\n- Equity package\n- Remote-first culture\n- Health, dental, and vision insurance',
  'summarize project': '## Project Summary: Website Redesign\n\n**Progress:** 65% complete\n**Budget:** $85,000 / $120,000 (71% used)\n**Status:** At Risk (15% behind schedule)\n\n### Team\n- Project Manager: Taylor Reed\n- 3 Developers, 1 Designer\n\n### Milestones\n- [x] Design system (Complete)\n- [x] Homepage (Complete)\n- [ ] Product pages (In Progress)\n- [ ] Checkout flow (Not Started)\n- [ ] QA & Launch (Not Started)\n\n### Risks\n1. Resource constraint on checkout flow\n2. Third-party API integration delay\n3. Content migration pending\n\n### Recommendation\nReallocate 1 developer from the blog module to checkout. Extend timeline by 2 weeks.',
  'generate quotation': '## Quotation Draft\n\n**To:** Acme Corp\n**Date:** Today\n**Valid Until:** 30 days\n\n### Items\n| Description | Qty | Unit Price | Total |\n|-------------|-----|-----------|-------|\n| Enterprise License | 50 | $300/yr | $15,000 |\n| Premium Support | 1 | $2,500 | $2,500 |\n| Implementation | 1 | $1,000 | $1,000 |\n| **Total** | | | **$18,500** |\n\nShall I create this quotation in the system?',
  'default': "I can help you with that. Based on the available data, here's what I found:\n\nThe system has processed your request and identified relevant records. I can provide detailed analysis, generate reports, draft communications, or perform automated tasks.\n\nWhat specific aspect would you like me to focus on?",
};

export function generateMockResponse(query: string): string {
  const q = query.toLowerCase();
  for (const [key, val] of Object.entries(mockResponseMap)) {
    if (key !== 'default' && q.includes(key)) return val;
  }
  return mockResponseMap.default;
}
