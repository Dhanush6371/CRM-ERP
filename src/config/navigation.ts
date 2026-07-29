import {
  LayoutDashboard, ShoppingCart, Package, Factory, Calculator,
  Truck, FolderKanban, Users, LifeBuoy, Megaphone, Globe,
  FileText, Calendar, CheckSquare, BarChart3, Shield, Settings,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';

export interface NavChild {
  to: string;
  label: string;
}

export interface NavModule {
  id: string;
  label: string;
  icon: LucideIcon;
  children: NavChild[];
}

export const navModules: NavModule[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, children: [{ to: '/', label: 'Overview' }] },
  {
    id: 'ai', label: 'AI Workspace', icon: Sparkles, children: [
      { to: '/ai/dashboard', label: 'Dashboard' },
      { to: '/ai/agents', label: 'My Agents' },
      { to: '/ai/conversations', label: 'Conversations' },
      { to: '/ai/prompts', label: 'Prompt Library' },
      { to: '/ai/analytics', label: 'AI Analytics' },
    ],
  },
  {
    id: 'sales', label: 'Sales', icon: ShoppingCart, children: [
      { to: '/sales/crm', label: 'CRM' },
      { to: '/sales/customers', label: 'Customers' },
      { to: '/sales/leads', label: 'Leads' },
      { to: '/sales/companies', label: 'Companies' },
      { to: '/sales/opportunities', label: 'Opportunities' },
      { to: '/sales/quotations', label: 'Quotations' },
      { to: '/sales/orders', label: 'Sales Orders' },
      { to: '/sales/products', label: 'Products' },
      { to: '/sales/pricelists', label: 'Pricelists' },
    ],
  },
  {
    id: 'inventory', label: 'Inventory', icon: Package, children: [
      { to: '/inventory/dashboard', label: 'Dashboard' },
      { to: '/inventory/products', label: 'Products' },
      { to: '/inventory/categories', label: 'Categories' },
      { to: '/inventory/warehouses', label: 'Warehouses' },
      { to: '/inventory/stock', label: 'Stock' },
      { to: '/inventory/transfers', label: 'Transfers' },
      { to: '/inventory/purchase-orders', label: 'Purchase Orders' },
      { to: '/inventory/vendors', label: 'Vendors' },
    ],
  },
  {
    id: 'manufacturing', label: 'Manufacturing', icon: Factory, children: [
      { to: '/manufacturing/dashboard', label: 'Dashboard' },
      { to: '/manufacturing/orders', label: 'Manufacturing Orders' },
      { to: '/manufacturing/bom', label: 'Bill of Materials' },
      { to: '/manufacturing/work-centers', label: 'Work Centers' },
      { to: '/manufacturing/planning', label: 'Production Planning' },
    ],
  },
  {
    id: 'accounting', label: 'Accounting', icon: Calculator, children: [
      { to: '/accounting/dashboard', label: 'Dashboard' },
      { to: '/accounting/invoices', label: 'Invoices' },
      { to: '/accounting/bills', label: 'Bills' },
      { to: '/accounting/payments', label: 'Payments' },
      { to: '/accounting/expenses', label: 'Expenses' },
      { to: '/accounting/taxes', label: 'Taxes' },
      { to: '/accounting/chart-of-accounts', label: 'Chart of Accounts' },
    ],
  },
  {
    id: 'purchasing', label: 'Purchasing', icon: Truck, children: [
      { to: '/purchasing/dashboard', label: 'Dashboard' },
      { to: '/purchasing/vendors', label: 'Vendors' },
      { to: '/purchasing/rfqs', label: 'RFQs' },
      { to: '/purchasing/purchase-orders', label: 'Purchase Orders' },
      { to: '/purchasing/receipts', label: 'Receipts' },
    ],
  },
  {
    id: 'projects', label: 'Projects', icon: FolderKanban, children: [
      { to: '/projects/dashboard', label: 'Dashboard' },
      { to: '/projects/projects', label: 'Projects' },
      { to: '/projects/kanban', label: 'Kanban' },
      { to: '/projects/gantt', label: 'Gantt' },
      { to: '/projects/timesheets', label: 'Timesheets' },
    ],
  },
  {
    id: 'hr', label: 'Human Resources', icon: Users, children: [
      { to: '/hr/dashboard', label: 'Dashboard' },
      { to: '/hr/employees', label: 'Employees' },
      { to: '/hr/departments', label: 'Departments' },
      { to: '/hr/attendance', label: 'Attendance' },
      { to: '/hr/leave', label: 'Leave Management' },
      { to: '/hr/payroll', label: 'Payroll' },
      { to: '/hr/recruitment', label: 'Recruitment' },
    ],
  },
  {
    id: 'helpdesk', label: 'Helpdesk', icon: LifeBuoy, children: [
      { to: '/helpdesk/dashboard', label: 'Dashboard' },
      { to: '/helpdesk/tickets', label: 'Tickets' },
      { to: '/helpdesk/sla', label: 'SLA' },
      { to: '/helpdesk/knowledge-base', label: 'Knowledge Base' },
    ],
  },
  {
    id: 'marketing', label: 'Marketing', icon: Megaphone, children: [
      { to: '/marketing/dashboard', label: 'Dashboard' },
      { to: '/marketing/campaigns', label: 'Campaigns' },
      { to: '/marketing/email', label: 'Email Marketing' },
      { to: '/marketing/sms', label: 'SMS Campaigns' },
      { to: '/marketing/social', label: 'Social Media' },
    ],
  },
  {
    id: 'website', label: 'Website', icon: Globe, children: [
      { to: '/website/dashboard', label: 'Dashboard' },
      { to: '/website/pages', label: 'Pages' },
      { to: '/website/blog', label: 'Blog' },
      { to: '/website/forms', label: 'Forms' },
      { to: '/website/seo', label: 'SEO' },
    ],
  },
  {
    id: 'documents', label: 'Documents', icon: FileText, children: [
      { to: '/documents/dashboard', label: 'Dashboard' },
      { to: '/documents/files', label: 'File Manager' },
      { to: '/documents/shared', label: 'Shared Documents' },
    ],
  },
  { id: 'calendar', label: 'Calendar', icon: Calendar, children: [{ to: '/calendar', label: 'Calendar' }] },
  { id: 'tasks', label: 'Tasks', icon: CheckSquare, children: [{ to: '/tasks', label: 'Tasks' }] },
  { id: 'reports', label: 'Reports', icon: BarChart3, children: [{ to: '/reports', label: 'Reports' }] },
  {
    id: 'admin', label: 'Administration', icon: Shield, children: [
      { to: '/admin', label: 'Dashboard' },
      { to: '/admin/users', label: 'Users' },
      { to: '/admin/roles', label: 'Roles' },
      { to: '/admin/permissions', label: 'Permissions' },
      { to: '/admin/audit-logs', label: 'Audit Logs' },
    ],
  },
  { id: 'settings', label: 'Settings', icon: Settings, children: [{ to: '/settings', label: 'Settings' }] },
];
