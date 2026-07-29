import type { FileItem } from '@/types/erp';
import { pick, randInt, makeDate, fullName } from './helpers';

export const files: FileItem[] = Array.from({ length: 30 }, (_, i) => ({
  id: `FILE-${String(i + 1).padStart(4, '0')}`,
  name: pick(['Annual Report 2024.pdf', 'Q3 Financials.xlsx', 'Employee Handbook.pdf', 'Product Specs.docx', 'Marketing Plan.pdf', 'Team Photo.jpg', 'Contract Template.pdf', 'Budget Proposal.xlsx', 'Meeting Notes.docx', 'Logo Assets.zip', 'Brand Guidelines.pdf', 'Sales Deck.pptx', 'Org Chart.pdf', 'Privacy Policy.pdf', 'Invoice Template.xlsx', 'Customer List.csv', 'Roadmap 2024.pdf', 'API Documentation.pdf', 'Onboarding Guide.pdf', 'Training Materials.pdf', 'Vendor Agreement.pdf', 'Lease Document.pdf', 'Insurance Policy.pdf', 'Tax Returns.pdf', 'Audit Report.pdf', 'Strategic Plan.pdf', 'Competitor Analysis.xlsx', 'User Research.pdf', 'Wireframes.fig', 'Style Guide.pdf'], i),
  type: pick(['folder', 'pdf', 'image', 'doc', 'sheet'] as const, i),
  size: pick(['2.4 MB', '1.2 MB', '450 KB', '8.7 MB', '15 MB', '320 KB', '5.1 MB', '12 MB', '780 KB', '3.3 MB'], i),
  owner: fullName(i + 1),
  modified: makeDate(randInt(0, 30, i + 1)),
  shared: i % 3 === 0,
}));
