import type { ManufacturingOrder, BillOfMaterials, WorkCenter, ProductionPlan } from '@/types/erp';
import { pick, randInt, makeDate, makeFutureDate, productNames } from './helpers';

export const manufacturingOrders: ManufacturingOrder[] = Array.from({ length: 30 }, (_, i) => ({
  id: `MO-${String(i + 1).padStart(4, '0')}`,
  number: `MO-2024-${String(i + 1).padStart(4, '0')}`,
  product: pick(productNames, i),
  quantity: randInt(10, 500, i + 1),
  status: pick(['Planned', 'In Progress', 'Done', 'Cancelled'] as const, i),
  workCenter: pick(['Assembly Line A', 'CNC Station 1', 'Paint Booth', 'QC Station', 'Packaging'], i),
  startDate: makeDate(randInt(1, 30, i + 2)),
  endDate: makeFutureDate(randInt(1, 30, i + 3)),
}));

export const billOfMaterials: BillOfMaterials[] = Array.from({ length: 20 }, (_, i) => ({
  id: `BOM-${String(i + 1).padStart(4, '0')}`,
  product: pick(productNames, i),
  components: randInt(3, 15, i + 1),
  totalCost: randInt(50, 2000, i + 2) * 10,
  unit: pick(['pcs', 'set', 'box'], i),
  version: `v${randInt(1, 4, i + 3)}.${randInt(0, 9, i + 4)}`,
}));

export const workCenters: WorkCenter[] = Array.from({ length: 10 }, (_, i) => ({
  id: `WC-${String(i + 1).padStart(4, '0')}`,
  name: pick(['Assembly Line A', 'CNC Station 1', 'CNC Station 2', 'Paint Booth', 'QC Station', 'Packaging Line', 'Welding Bay', 'Injection Molding'], i),
  capacity: randInt(100, 1000, i + 1),
  efficiency: randInt(75, 99, i + 2),
  status: pick(['Available', 'Busy', 'Down'] as const, i),
  costPerHour: randInt(50, 300, i + 3) * 10,
}));

export const productionPlans: ProductionPlan[] = Array.from({ length: 15 }, (_, i) => ({
  id: `PP-${String(i + 1).padStart(4, '0')}`,
  product: pick(productNames, i),
  quantity: randInt(50, 1000, i + 1),
  startDate: makeFutureDate(randInt(1, 30, i + 2)),
  endDate: makeFutureDate(randInt(10, 60, i + 3)),
  status: pick(['Planned', 'Confirmed', 'In Progress', 'Done'] as const, i),
}));
