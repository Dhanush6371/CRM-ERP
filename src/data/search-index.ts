import { navModules } from '@/config/navigation';
import { customers } from '@/data/mock';
import { products } from '@/data/sales';
import { inventoryVendors } from '@/data/inventory';
import { employees } from '@/data/hr';
import { projects } from '@/data/projects';
import { invoices } from '@/data/accounting';
import { purchaseOrders } from '@/data/purchasing';
import { manufacturingOrders } from '@/data/manufacturing';
import { tickets } from '@/data/helpdesk';
import { campaigns } from '@/data/marketing';

export interface SearchEntry {
  id: string;
  label: string;
  subtitle?: string;
  to: string;
  type: string;
  icon: string;
  group: string;
}

export const searchIndex: SearchEntry[] = [
  // Pages
  ...navModules.flatMap((mod) =>
    mod.children.map((child) => ({
      id: `page-${child.to}`,
      label: child.label,
      subtitle: mod.label,
      to: child.to,
      type: 'page',
      icon: 'Layout',
      group: 'Pages',
    })),
  ),
  // Customers
  ...customers.slice(0, 30).map((c) => ({
    id: c.id, label: c.name, subtitle: c.email, to: '/sales/customers', type: 'customer', icon: 'User', group: 'Customers',
  })),
  // Products
  ...products.slice(0, 20).map((p) => ({
    id: p.id, label: p.name, subtitle: p.sku, to: '/inventory/products', type: 'product', icon: 'Package', group: 'Products',
  })),
  // Vendors
  ...inventoryVendors.slice(0, 15).map((v) => ({
    id: v.id, label: v.name, subtitle: v.email, to: '/inventory/vendors', type: 'vendor', icon: 'Truck', group: 'Vendors',
  })),
  // Employees
  ...employees.slice(0, 20).map((e) => ({
    id: e.id, label: e.name, subtitle: e.department, to: '/hr/employees', type: 'employee', icon: 'Users', group: 'Employees',
  })),
  // Projects
  ...projects.slice(0, 15).map((p) => ({
    id: p.id, label: p.name, subtitle: p.client, to: '/projects/projects', type: 'project', icon: 'FolderKanban', group: 'Projects',
  })),
  // Invoices
  ...invoices.slice(0, 15).map((i) => ({
    id: i.id, label: i.number, subtitle: i.customer, to: '/accounting/invoices', type: 'invoice', icon: 'FileText', group: 'Invoices',
  })),
  // Purchase Orders
  ...purchaseOrders.slice(0, 10).map((p) => ({
    id: p.id, label: p.number, subtitle: p.vendor, to: '/purchasing/purchase-orders', type: 'po', icon: 'ShoppingCart', group: 'Purchase Orders',
  })),
  // Manufacturing Orders
  ...manufacturingOrders.slice(0, 10).map((m) => ({
    id: m.id, label: m.number, subtitle: m.product, to: '/manufacturing/orders', type: 'mo', icon: 'Factory', group: 'Manufacturing',
  })),
  // Tickets
  ...tickets.slice(0, 10).map((t) => ({
    id: t.id, label: t.number, subtitle: t.subject, to: '/helpdesk/tickets', type: 'ticket', icon: 'LifeBuoy', group: 'Tickets',
  })),
  // Campaigns
  ...campaigns.slice(0, 10).map((c) => ({
    id: c.id, label: c.name, subtitle: c.channel, to: '/marketing/campaigns', type: 'campaign', icon: 'Megaphone', group: 'Marketing',
  })),
];

export interface QuickCommand {
  id: string;
  label: string;
  shortcut?: string;
  to?: string;
  action?: string;
  icon: string;
  group: string;
}

export const quickCommands: QuickCommand[] = [
  { id: 'cmd-dashboard', label: 'Open Dashboard', to: '/', icon: 'LayoutDashboard', group: 'Navigation' },
  { id: 'cmd-inventory', label: 'Open Inventory', to: '/inventory/products', icon: 'Package', group: 'Navigation' },
  { id: 'cmd-accounting', label: 'Open Accounting', to: '/accounting/dashboard', icon: 'Calculator', group: 'Navigation' },
  { id: 'cmd-reports', label: 'Open Reports', to: '/reports', icon: 'BarChart3', group: 'Navigation' },
  { id: 'cmd-new-invoice', label: 'New Invoice', to: '/accounting/invoices', icon: 'FilePlus', group: 'Create' },
  { id: 'cmd-new-customer', label: 'New Customer', to: '/sales/customers', icon: 'UserPlus', group: 'Create' },
  { id: 'cmd-new-vendor', label: 'New Vendor', to: '/inventory/vendors', icon: 'Truck', group: 'Create' },
  { id: 'cmd-new-product', label: 'Create Product', to: '/inventory/products', icon: 'PackagePlus', group: 'Create' },
  { id: 'cmd-new-deal', label: 'New Deal', to: '/sales/companies', icon: 'Briefcase', group: 'Create' },
  { id: 'cmd-new-task', label: 'New Task', to: '/tasks', icon: 'CheckSquare', group: 'Create' },
];
