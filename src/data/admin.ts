import type { AdminUser, Role, AuditLog } from '@/types/erp';
import { pick, randInt, makeDate, makeAvatar, makeEmail, fullName, departments } from './helpers';

export const adminUsers: AdminUser[] = Array.from({ length: 25 }, (_, i) => ({
  id: `USR-${String(i + 1).padStart(4, '0')}`,
  name: fullName(i + 1),
  email: makeEmail(fullName(i + 1)),
  role: pick(['Administrator', 'Manager', 'Sales Rep', 'Accountant', 'HR Manager', 'Support Agent', 'Viewer'], i),
  status: i % 8 === 0 ? 'Inactive' : i % 12 === 0 ? 'Suspended' : 'Active',
  lastLogin: makeDate(randInt(0, 7, i + 1)),
  avatar: makeAvatar(i + 500),
}));

export const roles: Role[] = Array.from({ length: 8 }, (_, i) => ({
  id: `ROLE-${String(i + 1).padStart(4, '0')}`,
  name: pick(['Administrator', 'Manager', 'Sales Representative', 'Accountant', 'HR Manager', 'Support Agent', 'Warehouse Manager', 'Viewer'], i),
  users: randInt(1, 20, i + 1),
  permissions: randInt(5, 50, i + 2),
  description: pick(['Full system access with all permissions', 'Manage team and view reports', 'Manage sales pipeline and customers', 'Access to financial modules', 'Manage employees and payroll', 'Handle customer tickets and knowledge base', 'Manage inventory and transfers', 'Read-only access to all modules'], i),
}));

export const auditLogs: AuditLog[] = Array.from({ length: 30 }, (_, i) => ({
  id: `LOG-${String(i + 1).padStart(4, '0')}`,
  user: fullName(i + 1),
  action: pick(['Login', 'Logout', 'Created record', 'Updated record', 'Deleted record', 'Exported data', 'Changed settings', 'Approved request', 'Rejected request', 'Viewed report'], i),
  module: pick(departments, i),
  ip: `192.168.${randInt(1, 255, i + 1)}.${randInt(1, 255, i + 2)}`,
  timestamp: makeDate(randInt(0, 7, i + 3)),
  details: pick(['User accessed dashboard', 'Modified customer profile', 'Generated monthly report', 'Updated pricing configuration', 'Approved expense report', 'Deleted old records', 'Changed user role', 'Exported sales data'], i),
}));
