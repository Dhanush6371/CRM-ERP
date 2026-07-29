import type { Opportunity, Quotation, SalesOrder, Product, Pricelist } from '@/types/erp';
import { pick, randInt, makeDate, makeFutureDate, companyNames, productNames, categories } from './helpers';

export const opportunities: Opportunity[] = Array.from({ length: 40 }, (_, i) => ({
  id: `OPP-${String(i + 1).padStart(4, '0')}`,
  name: `${pick(companyNames, i)} — ${pick(['Platform Deal', 'Annual License', 'Expansion', 'Pilot', 'Renewal'], i)}`,
  customer: pick(companyNames, i),
  value: randInt(5000, 200000, i + 1) * 10,
  stage: pick(['New', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost'] as const, i),
  probability: randInt(10, 95, i + 2),
  owner: `${pick(['Alex', 'Sam', 'Jordan', 'Taylor', 'Casey'], i)} ${pick(['Morgan', 'Carter', 'Lee', 'Reed', 'Brooks'], i)}`,
  expectedClose: makeFutureDate(randInt(1, 120, i + 3)),
  createdAt: makeDate(randInt(5, 200, i + 4)),
}));

export const quotations: Quotation[] = Array.from({ length: 35 }, (_, i) => ({
  id: `QUO-${String(i + 1).padStart(4, '0')}`,
  number: `Q-2024-${String(i + 1).padStart(4, '0')}`,
  customer: pick(companyNames, i),
  date: makeDate(randInt(1, 60, i + 1)),
  validUntil: makeFutureDate(randInt(7, 30, i + 2)),
  total: randInt(1000, 50000, i + 3) * 10,
  status: pick(['Draft', 'Sent', 'Accepted', 'Expired', 'Refused'] as const, i),
}));

export const salesOrders: SalesOrder[] = Array.from({ length: 50 }, (_, i) => ({
  id: `SO-${String(i + 1).padStart(4, '0')}`,
  number: `SO-2024-${String(i + 1).padStart(4, '0')}`,
  customer: pick(companyNames, i),
  date: makeDate(randInt(1, 90, i + 1)),
  total: randInt(1000, 80000, i + 2) * 10,
  status: pick(['Draft', 'Confirmed', 'Done', 'Cancelled'] as const, i),
  salesperson: `${pick(['Alex', 'Sam', 'Jordan', 'Taylor', 'Casey'], i)} ${pick(['Morgan', 'Carter', 'Lee', 'Reed', 'Brooks'], i)}`,
}));

export const products: Product[] = Array.from({ length: 50 }, (_, i) => {
  const stock = randInt(0, 500, i + 3);
  return {
    id: `PROD-${String(i + 1).padStart(4, '0')}`,
    name: pick(productNames, i),
    sku: `SKU-${String(i + 1).padStart(5, '0')}`,
    category: pick(categories, i),
    price: randInt(10, 2000, i + 1) * 10,
    cost: randInt(5, 1000, i + 2) * 10,
    stock,
    unit: pick(['pcs', 'box', 'set', 'kg', 'm'], i),
    status: stock === 0 ? 'Out of Stock' : stock < 50 ? 'Low Stock' : 'Available',
  };
});

export const pricelists: Pricelist[] = Array.from({ length: 12 }, (_, i) => ({
  id: `PL-${String(i + 1).padStart(4, '0')}`,
  name: `${pick(['Standard', 'Wholesale', 'VIP', 'Retail', 'Bulk', 'Partner'], i)} Price List`,
  currency: pick(['USD', 'EUR', 'GBP'], i),
  discount: pick([0, 5, 10, 15, 20, 25], i),
  validFrom: makeDate(randInt(30, 180, i + 1)),
  validUntil: makeFutureDate(randInt(30, 365, i + 2)),
  status: i % 4 === 0 ? 'Expired' : i % 5 === 0 ? 'Draft' : 'Active',
}));
