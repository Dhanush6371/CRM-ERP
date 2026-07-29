import { Briefcase, CheckCircle2, DollarSign, Clock } from 'lucide-react';
import { ModuleDashboard } from '@/components/shared/ModuleDashboard';
import { StatCard } from '@/components/shared/StatCard';
import { ChartCard } from '@/components/shared/ChartCard';
import { projectStatus, departmentPerformance } from '@/data/erp-charts';
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from 'recharts';
import { AskAIButton } from '@/modules/ai/components/AskAIButton';
import { useAIContext } from '@/modules/ai/context/AIContext';

const stats = [
  { label: 'Active Projects', value: '25', change: '+4', trend: 'up' as const, icon: <Briefcase className="h-5 w-5" />, iconClass: 'bg-primary/10 text-primary' },
  { label: 'Completed', value: '6', change: '+2', trend: 'up' as const, icon: <CheckCircle2 className="h-5 w-5" />, iconClass: 'bg-success/10 text-success' },
  { label: 'Total Budget', value: '$3.2M', change: '+12%', trend: 'up' as const, icon: <DollarSign className="h-5 w-5" />, iconClass: 'bg-warning/10 text-warning' },
  { label: 'Hours Logged', value: '1240', change: '+180', trend: 'up' as const, icon: <Clock className="h-5 w-5" />, iconClass: 'bg-chart-4/10 text-chart-4' },
];

export function ProjectsDashboardPage() {
  const { askAI } = useAIContext();
  return (
    <ModuleDashboard title="Projects Dashboard" description="Overview of projects, budgets, and performance" stats={stats} headerActions={<AskAIButton prompt="Summarize project status" onClick={askAI} />}>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard title="Project Status" description="Distribution by status" badge="Live" badgeClass="bg-success/10 text-success">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={projectStatus}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={90}
                innerRadius={50}
                paddingAngle={3}
              >
                {projectStatus.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Department Performance" description="Score by department" badge="Q4" badgeClass="bg-primary/10 text-primary">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={departmentPerformance} margin={{ left: -10, right: 10 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="dept" tick={{ fontSize: 12 }} className="text-muted-foreground" />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} className="text-muted-foreground" />
              <Tooltip />
              <Bar dataKey="score" radius={[6, 6, 0, 0]} fill="hsl(221 83% 53%)" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </ModuleDashboard>
  );
}
