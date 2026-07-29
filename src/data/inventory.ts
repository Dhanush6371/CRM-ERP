import type { Category, Warehouse, StockItem, Transfer, Vendor } from '@/types/erp';
import { pick, randInt, makeDate, makeFutureDate, makeAvatar, makeEmail, makePhone, companyNames, productNames, categories, locations, fullName } from './helpers';

export const inventoryCategories: Category[] = Array.from({ length: 15 }, (_, i) => ({
  id: `CAT-${String(i + 1).padStart(4, '0')}`,
  name: pick(categories, i),
  parent: i % 3 === 0 ? 'None' : pick(categories, i - 1 < 0 ? 0 : i - 1),
  products: randInt(3, 30, i + 1),
  description: `Category for ${pick(categories, i).toLowerCase()} products and related items.`,
}));

export const warehouses: Warehouse[] = Array.from({ length: 8 }, (_, i) => ({
  id: `WH-${String(i + 1).padStart(4, '0')}`,
  name: `${pick(locations, i).split(',')[0]} Warehouse`,
  code: `WH${String(i + 1).padStart(2, '0')}`,
  location: pick(locations, i),
  capacity: randInt(5000, 50000, i + 1),
  used: randInt(1000, 40000, i + 2),
  manager: fullName(i + 10),
}));

export const stockItems: StockItem[] = Array.from({ length: 40 }, (_, i) => {
  const qty = randInt(0, 800, i + 1);
  const reserved = randInt(0, Math.min(qty, 100), i + 2);
  return {
    id: `STK-${String(i + 1).padStart(4, '0')}`,
    product: pick(productNames, i),
    sku: `SKU-${String(i + 1).padStart(5, '0')}`,
    warehouse: pick(warehouses, i).name,
    quantity: qty,
    reserved,
    available: qty - reserved,
    unit: pick(['pcs', 'box', 'set', 'kg'], i),
  };
});

export const transfers: Transfer[] = Array.from({ length: 25 }, (_, i) => ({
  id: `TRF-${String(i + 1).padStart(4, '0')}`,
  number: `TRF-2024-${String(i + 1).padStart(4, '0')}`,
  from: pick(warehouses, i).name,
  to: pick(warehouses, i + 1).name,
  product: pick(productNames, i),
  quantity: randInt(10, 200, i + 1),
  status: pick(['Draft', 'Waiting', 'Ready', 'Done'] as const, i),
  date: makeFutureDate(randInt(-5, 20, i + 2)),
}));

export const inventoryVendors: Vendor[] = Array.from({ length: 20 }, (_, i) => ({
  id: `VND-${String(i + 1).padStart(4, '0')}`,
  name: pick(companyNames, i),
  email: `procurement@${pick(companyNames, i).toLowerCase().replace(/[^a-z]/g, '')}.com`,
  phone: makePhone(i + 5),
  rating: randInt(3, 5, i + 1),
  totalOrders: randInt(5, 100, i + 2),
  totalSpent: randInt(10, 500, i + 3) * 1000,
  status: i % 5 === 0 ? 'Inactive' : 'Active',
  avatar: makeAvatar(i + 300),
}));
