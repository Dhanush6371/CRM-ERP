import type {
  Customer,
  Lead,
  Company,
  Deal,
  Task,
  Activity,
  Notification,
  CalendarEvent,
  User,
} from '@/types';

const firstNames = [
  'James', 'Mary', 'Robert', 'Patricia', 'John', 'Jennifer', 'Michael', 'Linda',
  'William', 'Elizabeth', 'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica',
  'Thomas', 'Sarah', 'Charles', 'Karen', 'Christopher', 'Nancy', 'Daniel', 'Lisa',
  'Matthew', 'Betty', 'Anthony', 'Margaret', 'Mark', 'Sandra', 'Donald', 'Ashley',
  'Steven', 'Kimberly', 'Paul', 'Emily', 'Andrew', 'Donna', 'Joshua', 'Michelle',
  'Kenneth', 'Carol', 'Kevin', 'Amanda', 'Brian', 'Dorothy', 'George', 'Melissa',
  'Edward', 'Deborah', 'Ronald', 'Stephanie', 'Timothy', 'Rebecca', 'Jason', 'Sharon',
  'Jeffrey', 'Laura', 'Ryan', 'Cynthia', 'Jacob', 'Kathleen', 'Gary', 'Amy',
  'Nicholas', 'Shirley', 'Eric', 'Angela', 'Jonathan', 'Helen', 'Stephen', 'Anna',
  'Larry', 'Brenda', 'Justin', 'Pamela', 'Scott', 'Nicole', 'Brandon', 'Emma',
  'Benjamin', 'Samantha', 'Samuel', 'Katherine', 'Gregory', 'Christine', 'Frank', 'Debra',
  'Alexander', 'Rachel', 'Raymond', 'Catherine', 'Patrick', 'Carolyn', 'Jack', 'Janet',
];

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
  'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson',
  'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson',
  'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker',
  'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores',
  'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell',
  'Carter', 'Roberts', 'Gomez', 'Phillips', 'Evans', 'Turner', 'Diaz', 'Parker',
  'Cruz', 'Edwards', 'Collins', 'Reyes', 'Stewart', 'Morris', 'Morales', 'Murphy',
];

const companyNames = [
  'Acme Corp', 'Globex Inc', 'Initech', 'Umbrella Group', 'Hooli', 'Pied Piper',
  'Stark Industries', 'Wayne Enterprises', 'Soylent Corp', 'Cyberdyne Systems',
  'Massive Dynamic', 'Aperture Science', 'Blackrock', 'Wonka Industries', 'Nakatomi',
  'Vandelay Industries', 'Pendant Publishing', 'Dunder Mifflin', 'Paper Street',
  'Tyrell Corporation', 'Weyland Corp', 'Los Pollos Hermanos', 'Sterling Cooper',
  'Pawnee Software', 'Jefferies Group', 'Pruis Capital', 'Vortex Data', 'Nimbus Labs',
  'Cobalt Systems', 'Helix Digital',
];

const industries = [
  'Technology', 'Finance', 'Healthcare', 'Manufacturing', 'Retail', 'Education',
  'Media', 'Real Estate', 'Energy', 'Transportation', 'Consulting', 'Hospitality',
];

const positions = [
  'CEO', 'CTO', 'CFO', 'VP of Sales', 'Marketing Director', 'Product Manager',
  'Head of Operations', 'Sales Manager', 'Business Analyst', 'Engineering Lead',
  'Customer Success Manager', 'Procurement Officer',
];

const locations = [
  'New York, NY', 'San Francisco, CA', 'Austin, TX', 'Seattle, WA', 'Chicago, IL',
  'Boston, MA', 'Denver, CO', 'Atlanta, GA', 'Los Angeles, CA', 'Miami, FL',
  'London, UK', 'Toronto, CA', 'Berlin, DE', 'Sydney, AU', 'Singapore', 'Tokyo, JP',
];

const leadSources = [
  'Website', 'Referral', 'LinkedIn', 'Cold Call', 'Email Campaign', 'Event', 'Partner', 'Social Media',
];

const tagPool = ['VIP', 'Enterprise', 'SMB', 'Startup', 'Newsletter', 'Trial', 'Renewal', 'Upsell', 'At Risk', 'Champion'];

function pick<T>(arr: T[], i: number): T {
  return arr[i % arr.length];
}

function randInt(min: number, max: number, seed: number): number {
  const x = Math.sin(seed) * 10000;
  const frac = x - Math.floor(x);
  return Math.floor(min + frac * (max - min + 1));
}

function makeEmail(name: string, company: string): string {
  const domain = company.toLowerCase().replace(/[^a-z]/g, '').slice(0, 12) + '.com';
  return `${name.toLowerCase().replace(/\s+/g, '.')}@${domain}`;
}

function makePhone(seed: number): string {
  return `+1 (${randInt(200, 999, seed)}) ${randInt(200, 999, seed + 1)}-${randInt(1000, 9999, seed + 2)}`;
}

function makeAvatar(seed: number): string {
  return `https://api.dicebear.com/7.x/initials/svg?seed=${seed}&backgroundColor=2563eb,7c3aed,059669,d97706,dc2626,db2777&textColor=ffffff`;
}

function makeDate(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString();
}

function makeFutureDate(daysAhead: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  return d.toISOString();
}

// ---- Customers (100) ----
export const customers: Customer[] = Array.from({ length: 100 }, (_, i) => {
  const first = pick(firstNames, i * 3 + 1);
  const last = pick(lastNames, i * 5 + 2);
  const company = pick(companyNames, i);
  const name = `${first} ${last}`;
  const status: Customer['status'] = i % 9 === 0 ? 'Churned' : i % 4 === 0 ? 'Inactive' : 'Active';
  return {
    id: `CUST-${String(i + 1).padStart(4, '0')}`,
    name,
    email: makeEmail(name, company),
    phone: makePhone(i + 10),
    company,
    position: pick(positions, i),
    status,
    avatar: makeAvatar(i + 1),
    location: pick(locations, i),
    value: randInt(5000, 250000, i + 7) * 10,
    tags: [pick(tagPool, i), pick(tagPool, i + 3)],
    lastContact: makeDate(randInt(1, 60, i + 3)),
    createdAt: makeDate(randInt(30, 400, i + 5)),
  };
});

// ---- Leads (60) ----
const leadStatuses: Lead['status'][] = ['New', 'Contacted', 'Qualified', 'Proposal', 'Won', 'Lost'];
export const leads: Lead[] = Array.from({ length: 60 }, (_, i) => {
  const first = pick(firstNames, i * 7 + 3);
  const last = pick(lastNames, i * 4 + 1);
  const company = pick(companyNames, i + 2);
  const name = `${first} ${last}`;
  return {
    id: `LEAD-${String(i + 1).padStart(4, '0')}`,
    name,
    email: makeEmail(name, company),
    phone: makePhone(i + 20),
    company,
    status: leadStatuses[i % 6],
    source: pick(leadSources, i),
    score: randInt(20, 95, i + 1),
    value: randInt(2000, 80000, i + 4) * 10,
    avatar: makeAvatar(i + 50),
    owner: `${pick(firstNames, i + 11)} ${pick(lastNames, i + 9)}`,
    createdAt: makeDate(randInt(1, 90, i + 2)),
  };
});

// ---- Companies (30) ----
export const companies: Company[] = Array.from({ length: 30 }, (_, i) => {
  const name = companyNames[i] ?? `Company ${i + 1}`;
  return {
    id: `COMP-${String(i + 1).padStart(4, '0')}`,
    name,
    industry: pick(industries, i),
    website: `https://www.${name.toLowerCase().replace(/[^a-z]/g, '')}.com`,
    employees: randInt(10, 5000, i + 1),
    revenue: randInt(1, 50, i + 2) * 1000000,
    logo: makeAvatar(i + 100),
    location: pick(locations, i),
    status: i % 5 === 0 ? 'Inactive' : 'Active',
    contacts: randInt(1, 15, i + 3),
    deals: randInt(0, 8, i + 4),
    description: `${name} is a leading ${pick(industries, i).toLowerCase()} company delivering innovative solutions to clients worldwide.`,
    founded: 1990 + randInt(0, 33, i + 5),
  };
});

// ---- Deals (75) ----
const dealStages: Deal['stage'][] = ['Lead', 'Qualified', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost'];
export const deals: Deal[] = Array.from({ length: 75 }, (_, i) => {
  const company = pick(companyNames, i + 1);
  const contact = `${pick(firstNames, i * 2)} ${pick(lastNames, i * 3)}`;
  const stage = dealStages[i % 6];
  return {
    id: `DEAL-${String(i + 1).padStart(4, '0')}`,
    title: `${company} — ${pick(['Annual License', 'Platform Upgrade', 'Pilot Program', 'Enterprise Plan', 'Renewal', 'Expansion'], i)}`,
    company,
    contact,
    value: randInt(5000, 150000, i + 1) * 10,
    stage,
    probability: stage === 'Closed Won' ? 100 : stage === 'Closed Lost' ? 0 : randInt(20, 90, i + 2),
    owner: `${pick(firstNames, i + 13)} ${pick(lastNames, i + 7)}`,
    expectedClose: makeFutureDate(randInt(1, 120, i + 3)),
    createdAt: makeDate(randInt(10, 200, i + 4)),
  };
});

// ---- Tasks (50) ----
const priorities: Task['priority'][] = ['Low', 'Medium', 'High', 'Urgent'];
const taskStatuses: Task['status'][] = ['Todo', 'In Progress', 'Done'];
const taskTitles = [
  'Follow up with prospect', 'Prepare proposal deck', 'Schedule demo call',
  'Send contract renewal', 'Update CRM records', 'Review Q3 pipeline',
  'Call back missed lead', 'Draft email campaign', 'Finalize onboarding docs',
  'Negotiate pricing terms', 'Confirm meeting agenda', 'Upload signed NDA',
];

export const tasks: Task[] = Array.from({ length: 50 }, (_, i) => ({
  id: `TASK-${String(i + 1).padStart(4, '0')}`,
  title: pick(taskTitles, i),
  description: `${pick(taskTitles, i)} — ensure all details are confirmed and stakeholders notified before the deadline.`,
  priority: pick(priorities, i),
  status: taskStatuses[i % 3],
  dueDate: makeFutureDate(randInt(-5, 20, i + 1)),
  assignee: `${pick(firstNames, i + 4)} ${pick(lastNames, i + 6)}`,
  relatedTo: pick(companyNames, i),
  createdAt: makeDate(randInt(1, 30, i + 2)),
}));

// ---- Activities (40) ----
const activityTypes: Activity['type'][] = ['Call', 'Email', 'Meeting', 'Note', 'Task'];
const activityTitles: Record<Activity['type'], string[]> = {
  Call: ['Discovery call with', 'Follow-up call to', 'Demo call with'],
  Email: ['Sent proposal to', 'Replied to inquiry from', 'Sent onboarding email to'],
  Meeting: ['Quarterly review with', 'Onboarding meeting with', 'Strategy session with'],
  Note: ['Added note on', 'Logged update for', 'Recorded feedback from'],
  Task: ['Assigned task to', 'Completed task for', 'Created follow-up task for'],
};

export const activities: Activity[] = Array.from({ length: 40 }, (_, i) => {
  const type = pick(activityTypes, i);
  const contact = `${pick(firstNames, i * 2 + 1)} ${pick(lastNames, i * 3 + 2)}`;
  return {
    id: `ACT-${String(i + 1).padStart(4, '0')}`,
    type,
    title: `${pick(activityTitles[type], i)} ${contact}`,
    description: `${type} completed regarding ${pick(companyNames, i)}. All action items documented and next steps scheduled.`,
    contact,
    avatar: makeAvatar(i + 200),
    timestamp: makeDate(randInt(0, 30, i + 1)),
  };
});

// ---- Notifications ----
export const notifications: Notification[] = Array.from({ length: 12 }, (_, i) => {
  const types: Notification['type'][] = ['info', 'success', 'warning', 'error'];
  const titles = [
    'New lead assigned', 'Deal moved to Negotiation', 'Task due tomorrow',
    'Customer replied to email', 'Meeting in 30 minutes', 'Proposal accepted',
    'Contract expiring soon', 'New company added', 'Pipeline updated',
    'Report ready to view', 'Team member joined', 'Goal milestone reached',
  ];
  const messages = [
    'A new lead from LinkedIn has been assigned to you.',
    'The Globex deal has advanced to the Negotiation stage.',
    'You have 3 tasks due tomorrow. Review them now.',
    'Sarah Williams responded to your last email thread.',
    'Your meeting with Acme Corp starts in 30 minutes.',
    'The Hooli proposal has been accepted by the client.',
    'The Initech contract expires in 14 days. Plan renewal.',
    'A new company record was added to your pipeline.',
    'Your sales pipeline has been updated with new deals.',
    'Your monthly revenue report is ready to download.',
    'A new team member has joined your workspace.',
    'You have reached 80% of your quarterly revenue goal.',
  ];
  return {
    id: `NOTIF-${String(i + 1).padStart(4, '0')}`,
    type: pick(types, i),
    title: pick(titles, i),
    message: pick(messages, i),
    timestamp: makeDate(randInt(0, 7, i + 1)),
    read: i > 4,
  };
});

// ---- Calendar Events ----
export const calendarEvents: CalendarEvent[] = Array.from({ length: 20 }, (_, i) => {
  const types: CalendarEvent['type'][] = ['meeting', 'task', 'event', 'call'];
  const titles = [
    'Sales sync with Acme', 'Product demo — Globex', 'Q3 review meeting',
    'Contract negotiation', 'Team standup', 'Client onboarding call',
    'Marketing strategy session', 'Partner check-in', 'Pipeline review',
    'Customer feedback call', 'Vendor meeting', 'Quarterly planning',
  ];
  return {
    id: `EVT-${String(i + 1).padStart(4, '0')}`,
    title: pick(titles, i),
    date: makeFutureDate(randInt(-3, 25, i + 1)).split('T')[0],
    time: `${randInt(8, 17, i + 1)}:${i % 2 === 0 ? '00' : '30'}`,
    type: pick(types, i),
    attendees: [pick(firstNames, i), pick(firstNames, i + 5)],
    location: i % 3 === 0 ? 'Zoom' : pick(locations, i),
  };
});

// ---- Current User ----
export const currentUser: User = {
  name: 'Alex Morgan',
  email: 'admin@crm.com',
  role: 'Administrator',
  avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=AM&backgroundColor=2563eb&textColor=ffffff',
};

// ---- Dashboard Chart Data ----
export const revenueData = [
  { month: 'Jan', revenue: 42000, target: 38000 },
  { month: 'Feb', revenue: 48000, target: 40000 },
  { month: 'Mar', revenue: 55000, target: 45000 },
  { month: 'Apr', revenue: 51000, target: 50000 },
  { month: 'May', revenue: 63000, target: 55000 },
  { month: 'Jun', revenue: 71000, target: 60000 },
  { month: 'Jul', revenue: 68000, target: 65000 },
  { month: 'Aug', revenue: 78000, target: 70000 },
  { month: 'Sep', revenue: 85000, target: 75000 },
  { month: 'Oct', revenue: 92000, target: 80000 },
  { month: 'Nov', revenue: 98000, target: 85000 },
  { month: 'Dec', revenue: 112000, target: 90000 },
];

export const funnelData = [
  { stage: 'Leads', count: 480, value: 2400000 },
  { stage: 'Contacted', count: 320, value: 1800000 },
  { stage: 'Qualified', count: 210, value: 1450000 },
  { stage: 'Proposal', count: 140, value: 1100000 },
  { stage: 'Negotiation', count: 85, value: 780000 },
  { stage: 'Won', count: 52, value: 520000 },
];

export const leadSourceData = [
  { name: 'Website', value: 145, color: 'hsl(221 83% 53%)' },
  { name: 'Referral', value: 98, color: 'hsl(142 71% 45%)' },
  { name: 'LinkedIn', value: 76, color: 'hsl(38 92% 50%)' },
  { name: 'Email Campaign', value: 54, color: 'hsl(280 65% 60%)' },
  { name: 'Events', value: 32, color: 'hsl(340 75% 55%)' },
];

export const salesPerformanceData = [
  { rep: 'Alex Morgan', deals: 18, revenue: 245000 },
  { rep: 'Jordan Lee', deals: 14, revenue: 198000 },
  { rep: 'Sam Carter', deals: 22, revenue: 312000 },
  { rep: 'Taylor Reed', deals: 9, revenue: 134000 },
  { rep: 'Casey Brooks', deals: 16, revenue: 221000 },
];

export const conversionData = [
  { stage: 'Visitors', count: 12000, rate: 100 },
  { stage: 'Leads', count: 3200, rate: 26.7 },
  { stage: 'MQL', count: 1450, rate: 12.1 },
  { stage: 'SQL', count: 680, rate: 5.7 },
  { stage: 'Customers', count: 215, rate: 1.8 },
];

export const dealStageDistribution = [
  { stage: 'Lead', count: 18 },
  { stage: 'Qualified', count: 22 },
  { stage: 'Proposal', count: 14 },
  { stage: 'Negotiation', count: 11 },
  { stage: 'Closed Won', count: 6 },
  { stage: 'Closed Lost', count: 4 },
];
