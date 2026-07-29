import type { Invoice, Bill, Payment, Expense, Tax, AccountItem } from '@/types/erp';
import { pick, randInt, makeDate, makeFutureDate, companyNames, fullName } from './helpers';

export const invoices: Invoice[] = Array.from({ length: 50 }, (_, i) => ({
  id: `INV-${String(i + 1).padStart(4, '0')}`,
  number: `INV-2024-${String(i + 1).padStart(4, '0')}`,
  customer: pick(companyNames, i),
  date: makeDate(randInt(1, 90, i + 1)),
  dueDate: makeFutureDate(randInt(-20, 30, i + 2)),
  amount: randInt(500, 30000, i + 3) * 10,
  status: pick(['Draft', 'Posted', 'Paid', 'Overdue', 'Cancelled'] as const, i),
}));

export const bills: Bill[] = Array.from({ length: 40 }, (_, i) => ({
  id: `BILL-${String(i + 1).padStart(4, '0')}`,
  number: `BILL-2024-${String(i + 1).padStart(4, '0')}`,
  vendor: pick(companyNames, i),
  date: makeDate(randInt(1, 60, i + 1)),
  dueDate: makeFutureDate(randInt(-10, 30, i + 2)),
  amount: randInt(200, 20000, i + 3) * 10,
  status: pick(['Draft', 'Posted', 'Paid', 'Overdue'] as const, i),
}));

export const payments: Payment[] = Array.from({ length: 35 }, (_, i) => ({
  id: `PAY-${String(i + 1).padStart(4, '0')}`,
  number: `PAY-2024-${String(i + 1).padStart(4, '0')}`,
  partner: pick(companyNames, i),
  date: makeDate(randInt(1, 30, i + 1)),
  amount: randInt(500, 25000, i + 2) * 10,
  method: pick(['Bank Transfer', 'Credit Card', 'Cash', 'Check'] as const, i),
  type: i % 2 === 0 ? 'Inbound' : 'Outbound',
  status: pick(['Pending', 'Validated', 'Cancelled'] as const, i),
}));

export const expenses: Expense[] = Array.from({ length: 30 }, (_, i) => ({
  id: `EXP-${String(i + 1).padStart(4, '0')}`,
  description: pick(['Travel expense', 'Office supplies', 'Client lunch', 'Software license', 'Team event', 'Equipment purchase', 'Conference ticket', 'Parking fee'], i),
  employee: fullName(i + 5),
  date: makeDate(randInt(1, 45, i + 1)),
  amount: randInt(20, 2000, i + 2) * 10,
  category: pick(['Travel', 'Office', 'Meals', 'Software', 'Equipment', 'Events'], i),
  status: pick(['Draft', 'Submitted', 'Approved', 'Refused'] as const, i),
}));

export const taxes: Tax[] = Array.from({ length: 12 }, (_, i) => ({
  id: `TAX-${String(i + 1).padStart(4, '0')}`,
  name: pick(['VAT Standard', 'VAT Reduced', 'Sales Tax', 'Service Tax', 'GST', 'Import Duty'], i),
  rate: pick([5, 8, 10, 15, 18, 20, 25], i),
  scope: pick(['Sales', 'Purchases', 'Both'] as const, i),
  amount: randInt(1000, 50000, i + 1) * 10,
  status: i % 4 === 0 ? 'Archived' : 'Active',
}));

export const chartOfAccounts: AccountItem[] = Array.from({ length: 25 }, (_, i) => ({
  id: `ACC-${String(i + 1).padStart(4, '0')}`,
  code: String(1000 + i * 10),
  name: pick(['Cash', 'Bank', 'Accounts Receivable', 'Inventory', 'Equipment', 'Accounts Payable', 'Loans', 'Share Capital', 'Retained Earnings', 'Sales Revenue', 'Service Revenue', 'Cost of Goods Sold', 'Salaries', 'Rent', 'Utilities', 'Marketing', 'Depreciation', 'Interest', 'Taxes Payable', 'Accumulated Depreciation', 'Prepaid Expenses', 'Unearned Revenue', 'Office Supplies', 'Travel Expenses', 'Insurance'], i),
  type: pick(['Asset', 'Liability', 'Equity', 'Revenue', 'Expense'] as const, i),
  balance: randInt(-50000, 200000, i + 1),
}));
