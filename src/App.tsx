import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { WorkspaceProvider } from '@/context/WorkspaceContext';
import { AppLayout } from '@/components/layout/AppLayout';
import { Toaster } from '@/components/ui/toaster';
import type { ReactNode } from 'react';

// Error pages
import { NotFoundPage } from '@/pages/ErrorPages';

// Auth pages
import { LoginPage } from '@/pages/LoginPage';

// Main ERP dashboard
import { ERPDashboardPage } from '@/pages/ERPDashboardPage';

// Original CRM pages (reused under /sales/*)
import { CustomersPage } from '@/pages/CustomersPage';
import { LeadsPage } from '@/pages/LeadsPage';
import { CompaniesPage } from '@/pages/CompaniesPage';
import { DealsPage } from '@/pages/DealsPage';
import { CalendarPage } from '@/pages/CalendarPage';
import { TasksPage } from '@/pages/TasksPage';
import { ActivitiesPage } from '@/pages/ActivitiesPage';
import { ReportsPage } from '@/pages/ReportsPage';
import { NotificationsPage } from '@/pages/NotificationsPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { SettingsPage } from '@/pages/SettingsPage';

// Sales module
import { SalesDashboardPage } from '@/modules/sales/SalesDashboardPage';
import { OpportunitiesPage } from '@/modules/sales/OpportunitiesPage';
import { QuotationsPage } from '@/modules/sales/QuotationsPage';
import { SalesOrdersPage } from '@/modules/sales/SalesOrdersPage';
import { SalesProductsPage } from '@/modules/sales/SalesProductsPage';
import { PricelistsPage } from '@/modules/sales/PricelistsPage';

// Inventory module
import { InventoryDashboardPage } from '@/modules/inventory/InventoryDashboardPage';
import { InventoryProductsPage } from '@/modules/inventory/InventoryProductsPage';
import { InventoryCategoriesPage } from '@/modules/inventory/InventoryCategoriesPage';
import { InventoryWarehousesPage } from '@/modules/inventory/InventoryWarehousesPage';
import { InventoryStockPage } from '@/modules/inventory/InventoryStockPage';
import { InventoryTransfersPage } from '@/modules/inventory/InventoryTransfersPage';
import { InventoryPurchaseOrdersPage } from '@/modules/inventory/InventoryPurchaseOrdersPage';
import { InventoryVendorsPage } from '@/modules/inventory/InventoryVendorsPage';

// Manufacturing module
import { ManufacturingDashboardPage } from '@/modules/manufacturing/ManufacturingDashboardPage';
import { ManufacturingOrdersPage } from '@/modules/manufacturing/ManufacturingOrdersPage';
import { BOMPage } from '@/modules/manufacturing/BOMPage';
import { WorkCentersPage } from '@/modules/manufacturing/WorkCentersPage';
import { ProductionPlanningPage } from '@/modules/manufacturing/ProductionPlanningPage';

// Accounting module
import { AccountingDashboardPage } from '@/modules/accounting/AccountingDashboardPage';
import { InvoicesPage } from '@/modules/accounting/InvoicesPage';
import { BillsPage } from '@/modules/accounting/BillsPage';
import { PaymentsPage } from '@/modules/accounting/PaymentsPage';
import { ExpensesPage } from '@/modules/accounting/ExpensesPage';
import { TaxesPage } from '@/modules/accounting/TaxesPage';
import { ChartOfAccountsPage } from '@/modules/accounting/ChartOfAccountsPage';

// Purchasing module
import { PurchasingDashboardPage } from '@/modules/purchasing/PurchasingDashboardPage';
import { PurchasingVendorsPage } from '@/modules/purchasing/PurchasingVendorsPage';
import { RFQsPage } from '@/modules/purchasing/RFQsPage';
import { PurchasingOrdersPage } from '@/modules/purchasing/PurchasingOrdersPage';
import { ReceiptsPage } from '@/modules/purchasing/ReceiptsPage';

// Projects module
import { ProjectsDashboardPage } from '@/modules/projects/ProjectsDashboardPage';
import { ProjectsPage } from '@/modules/projects/ProjectsPage';
import { ProjectsKanbanPage } from '@/modules/projects/ProjectsKanbanPage';
import { ProjectsGanttPage } from '@/modules/projects/ProjectsGanttPage';
import { TimesheetsPage } from '@/modules/projects/TimesheetsPage';

// HR module
import { HRDashboardPage } from '@/modules/hr/HRDashboardPage';
import { EmployeesPage } from '@/modules/hr/EmployeesPage';
import { DepartmentsPage } from '@/modules/hr/DepartmentsPage';
import { AttendancePage } from '@/modules/hr/AttendancePage';
import { LeavePage } from '@/modules/hr/LeavePage';
import { PayrollPage } from '@/modules/hr/PayrollPage';
import { RecruitmentPage } from '@/modules/hr/RecruitmentPage';

// Helpdesk module
import { HelpdeskDashboardPage } from '@/modules/helpdesk/HelpdeskDashboardPage';
import { TicketsPage } from '@/modules/helpdesk/TicketsPage';
import { SLAPage } from '@/modules/helpdesk/SLAPage';
import { KnowledgeBasePage } from '@/modules/helpdesk/KnowledgeBasePage';

// Marketing module
import { MarketingDashboardPage } from '@/modules/marketing/MarketingDashboardPage';
import { CampaignsPage } from '@/modules/marketing/CampaignsPage';
import { EmailMarketingPage } from '@/modules/marketing/EmailMarketingPage';
import { SMSCampaignsPage } from '@/modules/marketing/SMSCampaignsPage';
import { SocialMediaPage } from '@/modules/marketing/SocialMediaPage';

// Website module
import { WebsiteDashboardPage } from '@/modules/website/WebsiteDashboardPage';
import { PagesPage } from '@/modules/website/PagesPage';
import { BlogPage } from '@/modules/website/BlogPage';
import { FormsPage } from '@/modules/website/FormsPage';
import { SEOPage } from '@/modules/website/SEOPage';

// Documents module
import { DocumentsDashboardPage } from '@/modules/documents/DocumentsDashboardPage';
import { FilesPage } from '@/modules/documents/FilesPage';
import { SharedDocumentsPage } from '@/modules/documents/SharedDocumentsPage';

// Administration module
import { AdminDashboardPage } from '@/modules/admin/AdminDashboardPage';
import { UsersPage } from '@/modules/admin/UsersPage';
import { RolesPage } from '@/modules/admin/RolesPage';
import { PermissionsPage } from '@/modules/admin/PermissionsPage';
import { AuditLogsPage } from '@/modules/admin/AuditLogsPage';

// AI Workspace module
import { AIDashboardPage } from '@/modules/ai/pages/AIDashboardPage';
import { MyAgentsPage } from '@/modules/ai/pages/MyAgentsPage';
import { ConversationsPage } from '@/modules/ai/pages/ConversationsPage';
import { PromptLibraryPage } from '@/modules/ai/pages/PromptLibraryPage';
import { AIAnalyticsPage } from '@/modules/ai/pages/AIAnalyticsPage';

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function PublicRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) return <Navigate to="/" replace />;
  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
      <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
        {/* ERP Dashboard */}
        <Route path="/" element={<ERPDashboardPage />} />

        {/* Sales module */}
        <Route path="/sales/crm" element={<SalesDashboardPage />} />
        <Route path="/sales/customers" element={<CustomersPage />} />
        <Route path="/sales/leads" element={<LeadsPage />} />
        <Route path="/sales/companies" element={<CompaniesPage />} />
        <Route path="/sales/opportunities" element={<OpportunitiesPage />} />
        <Route path="/sales/quotations" element={<QuotationsPage />} />
        <Route path="/sales/orders" element={<SalesOrdersPage />} />
        <Route path="/sales/products" element={<SalesProductsPage />} />
        <Route path="/sales/pricelists" element={<PricelistsPage />} />

        {/* Inventory module */}
        <Route path="/inventory/dashboard" element={<InventoryDashboardPage />} />
        <Route path="/inventory/products" element={<InventoryProductsPage />} />
        <Route path="/inventory/categories" element={<InventoryCategoriesPage />} />
        <Route path="/inventory/warehouses" element={<InventoryWarehousesPage />} />
        <Route path="/inventory/stock" element={<InventoryStockPage />} />
        <Route path="/inventory/transfers" element={<InventoryTransfersPage />} />
        <Route path="/inventory/purchase-orders" element={<InventoryPurchaseOrdersPage />} />
        <Route path="/inventory/vendors" element={<InventoryVendorsPage />} />

        {/* Manufacturing module */}
        <Route path="/manufacturing/dashboard" element={<ManufacturingDashboardPage />} />
        <Route path="/manufacturing/orders" element={<ManufacturingOrdersPage />} />
        <Route path="/manufacturing/bom" element={<BOMPage />} />
        <Route path="/manufacturing/work-centers" element={<WorkCentersPage />} />
        <Route path="/manufacturing/planning" element={<ProductionPlanningPage />} />

        {/* Accounting module */}
        <Route path="/accounting/dashboard" element={<AccountingDashboardPage />} />
        <Route path="/accounting/invoices" element={<InvoicesPage />} />
        <Route path="/accounting/bills" element={<BillsPage />} />
        <Route path="/accounting/payments" element={<PaymentsPage />} />
        <Route path="/accounting/expenses" element={<ExpensesPage />} />
        <Route path="/accounting/taxes" element={<TaxesPage />} />
        <Route path="/accounting/chart-of-accounts" element={<ChartOfAccountsPage />} />

        {/* Purchasing module */}
        <Route path="/purchasing/dashboard" element={<PurchasingDashboardPage />} />
        <Route path="/purchasing/vendors" element={<PurchasingVendorsPage />} />
        <Route path="/purchasing/rfqs" element={<RFQsPage />} />
        <Route path="/purchasing/purchase-orders" element={<PurchasingOrdersPage />} />
        <Route path="/purchasing/receipts" element={<ReceiptsPage />} />

        {/* Projects module */}
        <Route path="/projects/dashboard" element={<ProjectsDashboardPage />} />
        <Route path="/projects/projects" element={<ProjectsPage />} />
        <Route path="/projects/kanban" element={<ProjectsKanbanPage />} />
        <Route path="/projects/gantt" element={<ProjectsGanttPage />} />
        <Route path="/projects/timesheets" element={<TimesheetsPage />} />

        {/* HR module */}
        <Route path="/hr/dashboard" element={<HRDashboardPage />} />
        <Route path="/hr/employees" element={<EmployeesPage />} />
        <Route path="/hr/departments" element={<DepartmentsPage />} />
        <Route path="/hr/attendance" element={<AttendancePage />} />
        <Route path="/hr/leave" element={<LeavePage />} />
        <Route path="/hr/payroll" element={<PayrollPage />} />
        <Route path="/hr/recruitment" element={<RecruitmentPage />} />

        {/* Helpdesk module */}
        <Route path="/helpdesk/dashboard" element={<HelpdeskDashboardPage />} />
        <Route path="/helpdesk/tickets" element={<TicketsPage />} />
        <Route path="/helpdesk/sla" element={<SLAPage />} />
        <Route path="/helpdesk/knowledge-base" element={<KnowledgeBasePage />} />

        {/* Marketing module */}
        <Route path="/marketing/dashboard" element={<MarketingDashboardPage />} />
        <Route path="/marketing/campaigns" element={<CampaignsPage />} />
        <Route path="/marketing/email" element={<EmailMarketingPage />} />
        <Route path="/marketing/sms" element={<SMSCampaignsPage />} />
        <Route path="/marketing/social" element={<SocialMediaPage />} />

        {/* Website module */}
        <Route path="/website/dashboard" element={<WebsiteDashboardPage />} />
        <Route path="/website/pages" element={<PagesPage />} />
        <Route path="/website/blog" element={<BlogPage />} />
        <Route path="/website/forms" element={<FormsPage />} />
        <Route path="/website/seo" element={<SEOPage />} />

        {/* Documents module */}
        <Route path="/documents/dashboard" element={<DocumentsDashboardPage />} />
        <Route path="/documents/files" element={<FilesPage />} />
        <Route path="/documents/shared" element={<SharedDocumentsPage />} />

        {/* Standalone pages */}
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/tasks" element={<TasksPage />} />
        <Route path="/activities" element={<ActivitiesPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingsPage />} />

        {/* Administration module */}
        <Route path="/admin" element={<AdminDashboardPage />} />
        <Route path="/admin/users" element={<UsersPage />} />
        <Route path="/admin/roles" element={<RolesPage />} />
        <Route path="/admin/permissions" element={<PermissionsPage />} />
        <Route path="/admin/audit-logs" element={<AuditLogsPage />} />

        {/* AI Workspace module */}
        <Route path="/ai/dashboard" element={<AIDashboardPage />} />
        <Route path="/ai/agents" element={<MyAgentsPage />} />
        <Route path="/ai/conversations" element={<ConversationsPage />} />
        <Route path="/ai/prompts" element={<PromptLibraryPage />} />
        <Route path="/ai/analytics" element={<AIAnalyticsPage />} />
      </Route>
      <Route path="/404" element={<NotFoundPage />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <WorkspaceProvider>
          <BrowserRouter>
            <AppRoutes />
            <Toaster />
          </BrowserRouter>
        </WorkspaceProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
