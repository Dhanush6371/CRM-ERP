import type { RFQ, PurchaseOrder, Receipt } from '@/types/erp';
import { pick, randInt, makeDate, makeFutureDate, companyNames } from './helpers';

export const rfqs: RFQ[] = Array.from({ length: 25 }, (_, i) => ({
  id: `RFQ-${String(i + 1).padStart(4, '0')}`,
  number: `RFQ-2024-${String(i + 1).padStart(4, '0')}`,
  vendor: pick(companyNames, i),
  date: makeDate(randInt(1, 30, i + 1)),
  deadline: makeFutureDate(randInt(3, 20, i + 2)),
  status: pick(['Draft', 'Sent', 'Received', 'Accepted', 'Refused'] as const, i),
  total: randInt(1000, 50000, i + 3) * 10,
}));

export const purchaseOrders: PurchaseOrder[] = Array.from({ length: 40 }, (_, i) => ({
  id: `PO-${String(i + 1).padStart(4, '0')}`,
  number: `PO-2024-${String(i + 1).padStart(4, '0')}`,
  vendor: pick(companyNames, i),
  date: makeDate(randInt(1, 60, i + 1)),
  expected: makeFutureDate(randInt(1, 30, i + 2)),
  total: randInt(500, 40000, i + 3) * 10,
  status: pick(['Draft', 'Sent', 'Confirmed', 'Received', 'Cancelled'] as const, i),
}));

export const receipts: Receipt[] = Array.from({ length: 20 }, (_, i) => ({
  id: `RCPT-${String(i + 1).padStart(4, '0')}`,
  number: `RCPT-2024-${String(i + 1).padStart(4, '0')}`,
  vendor: pick(companyNames, i),
  date: makeDate(randInt(1, 20, i + 1)),
  status: pick(['Pending', 'Partial', 'Done'] as const, i),
  items: randInt(1, 15, i + 2),
}));
