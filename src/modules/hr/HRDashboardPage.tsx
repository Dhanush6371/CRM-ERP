import { Users, Calendar, DollarSign, UserPlus, TrendingUp } from 'lucide-react';
import { ModuleDashboard } from '@/components/shared/ModuleDashboard';
import { ChartCard } from '@/components/shared/ChartCard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { employeeDistribution, departmentPerformance } from '@/data/erp-charts';
import { employees, erpDepartments, attendanceRecords, leaveRequests, payrollRecords, jobPostings } from '@/data/hr';
import { AskAIButton } from '@/modules/ai/components/AskAIButton';
import { useAIContext } from '@/modules/ai/context/AIContext';

const stats = [
  { label: 'Total Employees', value: String(employees.length), change: '+4', trend: 'up' as const, icon: <Users className="h-5 w-5" />, iconClass: 'bg-primary/10 text-primary' },
  { label: 'Present Today', value: String(attendanceRecords.filter(a => a.status === 'Present').length), change: '+2%', trend: 'up' as const, icon: <Calendar className="h-5 w-5" />, iconClass: 'bg-success/10 text-success' },
  { label: 'Monthly Payroll', value: '$485K', change: '+3%', trend: 'up' as const, icon: <DollarSign className="h-5 w-5" />, iconClass: 'bg-warning/10 text-warning' },
  { label: 'Open Positions', value: String(jobPostings.filter(j => j.status === 'Open').length), change: '+2', trend: 'up' as const, icon: <UserPlus className="h-5 w-5" />, iconClass: 'bg-chart-4/10 text-chart-4' },
];

const moduleLinks = [
  { to: '/hr/employees', label: 'Employees', desc: `${employees.length} employees` },
  { to: '/hr/departments', label: 'Departments', desc: `${erpDepartments.length} departments` },
  { to: '/hr/attendance', label: 'Attendance', desc: `${attendanceRecords.length} records` },
  { to: '/hr/leave', label: 'Leave Management', desc: `${leaveRequests.filter(l => l.status === 'Pending').length} pending` },
  { to: '/hr/payroll', label: 'Payroll', desc: `${payrollRecords.length} records` },
  { to: '/hr/recruitment', label: 'Recruitment', desc: `${jobPostings.filter(j => j.status === 'Open').length} open` },
];

export function HRDashboardPage() {
  const { askAI } = useAIContext();
  return (
    <ModuleDashboard title="HR Dashboard" description="Employee, attendance, payroll, and recruitment overview" stats={stats} headerActions={<AskAIButton prompt="Create job description" onClick={askAI} />}>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ChartCard title="Employee Distribution" description="By department" className="lg:col-span-1">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={employeeDistribution} dataKey="value" nameKey="name" cx="50%" cy="45%" innerRadius={45} outerRadius={75} paddingAngle={3}>
                {employeeDistribution.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: '12px', fontSize: '13px' }} />
              <Legend verticalAlign="bottom" iconType="circle" wrapperStyle={{ fontSize: '11px' }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Department Performance" description="Average score" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={departmentPerformance} margin={{ left: 10, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="dept" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis domain={[0, 100]} stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))', borderRadius: '12px', fontSize: '13px' }} />
              <Bar dataKey="score" fill="hsl(var(--chart-2))" radius={[6, 6, 0, 0]} barSize={28} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="mt-4">
        <Card className="card-premium">
          <CardHeader className="pb-2"><CardTitle>Quick Access</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {moduleLinks.map((link) => (
                <Link key={link.to} to={link.to}>
                  <div className="rounded-xl border p-4 transition-colors hover:bg-accent/40">
                    <p className="text-sm font-medium">{link.label}</p>
                    <p className="text-xs text-muted-foreground">{link.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </ModuleDashboard>
  );
}
