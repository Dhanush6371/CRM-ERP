import { DollarSign, FileText, Receipt, TrendingUp } from 'lucide-react';
import { ModuleDashboard } from '@/components/shared/ModuleDashboard';
import { ChartCard } from '@/components/shared/ChartCard';
import { erpRevenueData, expenseBreakdown } from '@/data/erp-charts';
import {
  BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { AskAIButton } from '@/modules/ai/components/AskAIButton';
import { useAIContext } from '@/modules/ai/context/AIContext';

const stats = [
  { label: 'Total Revenue', value: '$8.2M', change: '+18.5%', trend: 'up' as const, icon: <DollarSign className="h-5 w-5" />, iconClass: 'bg-primary/10 text-primary' },
  { label: 'Open Invoices', value: '42', change: '+5', trend: 'up' as const, icon: <FileText className="h-5 w-5" />, iconClass: 'bg-blue-500/10 text-blue-600 dark:text-blue-400' },
  { label: 'Outstanding Bills', value: '28', change: '-3', trend: 'down' as const, icon: <Receipt className="h-5 w-5" />, iconClass: 'bg-amber-500/10 text-amber-600 dark:text-amber-400' },
  { label: 'Net Profit', value: '$2.1M', change: '+12.3%', trend: 'up' as const, icon: <TrendingUp className="h-5 w-5" />, iconClass: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
];

export function AccountingDashboardPage() {
  const { askAI } = useAIContext();
  return (
    <ModuleDashboard
      title="Accounting Dashboard"
      description="Track revenue, expenses, invoices, and financial performance"
      stats={stats}
      headerActions={<AskAIButton prompt="Show overdue invoices" onClick={askAI} />}
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard
          title="Revenue vs Purchases"
          description="Monthly financial performance"
          badge="2024"
          badgeClass="bg-primary/10 text-primary"
        >
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={erpRevenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted/40" vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{ borderRadius: '0.75rem', border: '1px solid hsl(var(--border))', background: 'hsl(var(--background))' }}
                formatter={(v: number) => `$${v.toLocaleString()}`}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="revenue" fill="hsl(221 83% 53%)" radius={[6, 6, 0, 0]} />
              <Bar dataKey="purchases" fill="hsl(142 71% 45%)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Expense Breakdown"
          description="Cost distribution by category"
          badge="YTD"
          badgeClass="bg-amber-500/10 text-amber-600 dark:text-amber-400"
        >
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={expenseBreakdown}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
              >
                {expenseBreakdown.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ borderRadius: '0.75rem', border: '1px solid hsl(var(--border))', background: 'hsl(var(--background))' }}
                formatter={(v: number) => `$${v.toLocaleString()}`}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </ModuleDashboard>
  );
}
