// ---- Sales Module ----
export interface Opportunity {
  id: string;
  name: string;
  customer: string;
  value: number;
  stage: 'New' | 'Qualified' | 'Proposal' | 'Negotiation' | 'Won' | 'Lost';
  probability: number;
  owner: string;
  expectedClose: string;
  createdAt: string;
}

export interface Quotation {
  id: string;
  number: string;
  customer: string;
  date: string;
  validUntil: string;
  total: number;
  status: 'Draft' | 'Sent' | 'Accepted' | 'Expired' | 'Refused';
}

export interface SalesOrder {
  id: string;
  number: string;
  customer: string;
  date: string;
  total: number;
  status: 'Draft' | 'Confirmed' | 'Done' | 'Cancelled';
  salesperson: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  unit: string;
  status: 'Available' | 'Out of Stock' | 'Low Stock';
}

export interface Pricelist {
  id: string;
  name: string;
  currency: string;
  discount: number;
  validFrom: string;
  validUntil: string;
  status: 'Active' | 'Expired' | 'Draft';
}

// ---- Inventory Module ----
export interface Category {
  id: string;
  name: string;
  parent: string;
  products: number;
  description: string;
}

export interface Warehouse {
  id: string;
  name: string;
  code: string;
  location: string;
  capacity: number;
  used: number;
  manager: string;
}

export interface StockItem {
  id: string;
  product: string;
  sku: string;
  warehouse: string;
  quantity: number;
  reserved: number;
  available: number;
  unit: string;
}

export interface Transfer {
  id: string;
  number: string;
  from: string;
  to: string;
  product: string;
  quantity: number;
  status: 'Draft' | 'Waiting' | 'Ready' | 'Done';
  date: string;
}

export interface Vendor {
  id: string;
  name: string;
  email: string;
  phone: string;
  rating: number;
  totalOrders: number;
  totalSpent: number;
  status: 'Active' | 'Inactive';
  avatar: string;
}

// ---- Manufacturing Module ----
export interface ManufacturingOrder {
  id: string;
  number: string;
  product: string;
  quantity: number;
  status: 'Planned' | 'In Progress' | 'Done' | 'Cancelled';
  workCenter: string;
  startDate: string;
  endDate: string;
}

export interface BillOfMaterials {
  id: string;
  product: string;
  components: number;
  totalCost: number;
  unit: string;
  version: string;
}

export interface WorkCenter {
  id: string;
  name: string;
  capacity: number;
  efficiency: number;
  status: 'Available' | 'Busy' | 'Down';
  costPerHour: number;
}

export interface ProductionPlan {
  id: string;
  product: string;
  quantity: number;
  startDate: string;
  endDate: string;
  status: 'Planned' | 'Confirmed' | 'In Progress' | 'Done';
}

// ---- Accounting Module ----
export interface Invoice {
  id: string;
  number: string;
  customer: string;
  date: string;
  dueDate: string;
  amount: number;
  status: 'Draft' | 'Posted' | 'Paid' | 'Overdue' | 'Cancelled';
}

export interface Bill {
  id: string;
  number: string;
  vendor: string;
  date: string;
  dueDate: string;
  amount: number;
  status: 'Draft' | 'Posted' | 'Paid' | 'Overdue';
}

export interface Payment {
  id: string;
  number: string;
  partner: string;
  date: string;
  amount: number;
  method: 'Bank Transfer' | 'Credit Card' | 'Cash' | 'Check';
  type: 'Inbound' | 'Outbound';
  status: 'Pending' | 'Validated' | 'Cancelled';
}

export interface Expense {
  id: string;
  description: string;
  employee: string;
  date: string;
  amount: number;
  category: string;
  status: 'Draft' | 'Submitted' | 'Approved' | 'Refused';
}

export interface Tax {
  id: string;
  name: string;
  rate: number;
  scope: 'Sales' | 'Purchases' | 'Both';
  amount: number;
  status: 'Active' | 'Archived';
}

export interface AccountItem {
  id: string;
  code: string;
  name: string;
  type: 'Asset' | 'Liability' | 'Equity' | 'Revenue' | 'Expense';
  balance: number;
}

// ---- Purchasing Module ----
export interface RFQ {
  id: string;
  number: string;
  vendor: string;
  date: string;
  deadline: string;
  status: 'Draft' | 'Sent' | 'Received' | 'Accepted' | 'Refused';
  total: number;
}

export interface PurchaseOrder {
  id: string;
  number: string;
  vendor: string;
  date: string;
  expected: string;
  total: number;
  status: 'Draft' | 'Sent' | 'Confirmed' | 'Received' | 'Cancelled';
}

export interface Receipt {
  id: string;
  number: string;
  vendor: string;
  date: string;
  status: 'Pending' | 'Partial' | 'Done';
  items: number;
}

// ---- Projects Module ----
export interface Project {
  id: string;
  name: string;
  client: string;
  manager: string;
  progress: number;
  budget: number;
  spent: number;
  status: 'Planning' | 'In Progress' | 'On Hold' | 'Completed' | 'Cancelled';
  startDate: string;
  endDate: string;
}

export interface Timesheet {
  id: string;
  employee: string;
  project: string;
  task: string;
  date: string;
  hours: number;
  description: string;
}

// ---- HR Module ----
export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  status: 'Active' | 'On Leave' | 'Inactive';
  hireDate: string;
  salary: number;
  avatar: string;
}

export interface Department {
  id: string;
  name: string;
  manager: string;
  employees: number;
  budget: number;
}

export interface AttendanceRecord {
  id: string;
  employee: string;
  date: string;
  checkIn: string;
  checkOut: string;
  hours: number;
  status: 'Present' | 'Late' | 'Absent' | 'Remote';
}

export interface LeaveRequest {
  id: string;
  employee: string;
  type: 'Annual' | 'Sick' | 'Personal' | 'Maternity' | 'Unpaid';
  startDate: string;
  endDate: string;
  days: number;
  status: 'Pending' | 'Approved' | 'Refused';
  reason: string;
}

export interface PayrollRecord {
  id: string;
  employee: string;
  period: string;
  gross: number;
  deductions: number;
  net: number;
  status: 'Draft' | 'Confirmed' | 'Paid';
}

export interface JobPosting {
  id: string;
  title: string;
  department: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Intern';
  applicants: number;
  postedDate: string;
  status: 'Open' | 'Closed' | 'On Hold';
}

// ---- Helpdesk Module ----
export interface Ticket {
  id: string;
  number: string;
  subject: string;
  customer: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  status: 'New' | 'In Progress' | 'Resolved' | 'Closed';
  assignee: string;
  createdAt: string;
  sla: string;
}

export interface SLA {
  id: string;
  name: string;
  priority: string;
  responseTime: string;
  resolutionTime: string;
  tickets: number;
  compliance: number;
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  category: string;
  author: string;
  views: number;
  helpful: number;
  updatedAt: string;
  status: 'Published' | 'Draft' | 'Archived';
}

// ---- Marketing Module ----
export interface Campaign {
  id: string;
  name: string;
  channel: 'Email' | 'Social' | 'SMS' | 'Web';
  budget: number;
  spent: number;
  reach: number;
  conversions: number;
  status: 'Draft' | 'Running' | 'Paused' | 'Completed';
  startDate: string;
}

export interface EmailCampaign {
  id: string;
  name: string;
  subject: string;
  recipients: number;
  opened: number;
  clicked: number;
  bounced: number;
  status: 'Draft' | 'Scheduled' | 'Sent' | 'Running';
  date: string;
}

export interface SMSCampaign {
  id: string;
  name: string;
  message: string;
  recipients: number;
  delivered: number;
  status: 'Draft' | 'Sent' | 'Scheduled';
  date: string;
}

export interface SocialPost {
  id: string;
  platform: 'Twitter' | 'LinkedIn' | 'Facebook' | 'Instagram';
  content: string;
  likes: number;
  comments: number;
  shares: number;
  status: 'Published' | 'Scheduled' | 'Draft';
  date: string;
}

// ---- Website Module ----
export interface WebPage {
  id: string;
  title: string;
  url: string;
  status: 'Published' | 'Draft' | 'Archived';
  views: number;
  updatedAt: string;
  author: string;
}

export interface BlogPost {
  id: string;
  title: string;
  author: string;
  category: string;
  status: 'Published' | 'Draft' | 'Scheduled';
  views: number;
  publishedAt: string;
}

export interface FormBuilder {
  id: string;
  name: string;
  submissions: number;
  status: 'Active' | 'Inactive';
  updatedAt: string;
  fields: number;
}

export interface SEOPage {
  id: string;
  page: string;
  score: number;
  keywords: number;
  issues: number;
  status: 'Good' | 'Needs Work' | 'Poor';
}

// ---- Documents Module ----
export interface FileItem {
  id: string;
  name: string;
  type: 'folder' | 'pdf' | 'image' | 'doc' | 'sheet';
  size: string;
  owner: string;
  modified: string;
  shared: boolean;
}

// ---- Administration Module ----
export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive' | 'Suspended';
  lastLogin: string;
  avatar: string;
}

export interface Role {
  id: string;
  name: string;
  users: number;
  permissions: number;
  description: string;
}

export interface AuditLog {
  id: string;
  user: string;
  action: string;
  module: string;
  ip: string;
  timestamp: string;
  details: string;
}
