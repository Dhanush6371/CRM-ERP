import type { Project, Timesheet } from '@/types/erp';
import { pick, randInt, makeDate, makeFutureDate, companyNames, fullName, productNames } from './helpers';

export const projects: Project[] = Array.from({ length: 25 }, (_, i) => ({
  id: `PRJ-${String(i + 1).padStart(4, '0')}`,
  name: pick(['Website Redesign', 'Mobile App Launch', 'ERP Implementation', 'Data Migration', 'Cloud Infrastructure', 'Marketing Campaign Q4', 'Product Overhaul', 'Security Audit', 'API Integration', 'Customer Portal'], i),
  client: pick(companyNames, i),
  manager: fullName(i + 3),
  progress: randInt(10, 100, i + 1),
  budget: randInt(10000, 200000, i + 2) * 10,
  spent: randInt(5000, 150000, i + 3) * 10,
  status: pick(['Planning', 'In Progress', 'On Hold', 'Completed', 'Cancelled'] as const, i),
  startDate: makeDate(randInt(10, 180, i + 4)),
  endDate: makeFutureDate(randInt(10, 120, i + 5)),
}));

export const timesheets: Timesheet[] = Array.from({ length: 40 }, (_, i) => ({
  id: `TS-${String(i + 1).padStart(4, '0')}`,
  employee: fullName(i + 1),
  project: pick(projects, i).name,
  task: pick(['Design review', 'Frontend development', 'Database setup', 'Testing', 'Client meeting', 'Documentation', 'Deployment', 'Bug fixing'], i),
  date: makeDate(randInt(0, 14, i + 1)),
  hours: randInt(1, 8, i + 2),
  description: `Worked on ${pick(productNames, i).toLowerCase()} related tasks for the project milestone.`,
}));
