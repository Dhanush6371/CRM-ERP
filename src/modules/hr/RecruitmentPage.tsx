import { useState } from 'react';
import { BriefcaseIcon, Building2, UserPlus, Calendar } from 'lucide-react';
import { ModulePageTemplate } from '@/components/shared/ModulePageTemplate';
import { DataTable, type Column } from '@/components/shared/DataTable';
import { Badge } from '@/components/ui/badge';
import { jobPostings } from '@/data/hr';
import type { JobPosting } from '@/types/erp';
import { cn } from '@/lib/utils';

const statusColors: Record<string, string> = {
  Open: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  Closed: 'bg-slate-500/10 text-slate-600 dark:text-slate-400',
  'On Hold': 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
};

export function RecruitmentPage() {
  const [selected] = useState<JobPosting | null>(null);

  const columns: Column<JobPosting>[] = [
    { key: 'title', header: 'Job Title', render: (r) => <span className="text-sm font-medium">{r.title}</span> },
    { key: 'department', header: 'Department', hideOnMobile: true, render: (r) => <span className="text-sm text-muted-foreground">{r.department}</span> },
    { key: 'type', header: 'Type', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{r.type}</span> },
    { key: 'applicants', header: 'Applicants', render: (r) => <span className="text-sm font-bold">{r.applicants}</span> },
    { key: 'postedDate', header: 'Posted', hideOnTablet: true, render: (r) => <span className="text-sm text-muted-foreground">{new Date(r.postedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span> },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="outline" className={cn('text-xs', statusColors[r.status])}>{r.status}</Badge> },
  ];

  return (
    <ModulePageTemplate
      title="Recruitment"
      description={`${jobPostings.length} job postings`}
      addLabel="New Job Posting"
      addFields={[
        { name: 'title', label: 'Job Title', placeholder: 'Senior Software Engineer' },
        { name: 'department', label: 'Department', placeholder: 'Engineering' },
        { name: 'type', label: 'Employment Type', placeholder: 'Full-time' },
      ]}
    >
      <DataTable
        data={jobPostings}
        columns={columns}
        searchKeys={['title', 'department', 'type']}
        searchPlaceholder="Search job postings..."
        filterOptions={[
          { label: 'All Status', value: 'status', options: ['Open', 'Closed', 'On Hold'].map(s => ({ label: s, value: s })) },
          { label: 'All Types', value: 'type', options: ['Full-time', 'Part-time', 'Contract', 'Intern'].map(s => ({ label: s, value: s })) },
        ]}
        emptyIcon={<BriefcaseIcon className="h-7 w-7 text-muted-foreground" />}
        emptyTitle="No job postings found"
      />
    </ModulePageTemplate>
  );
}
