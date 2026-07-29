import { FileText, FolderOpen, Share2, HardDrive } from 'lucide-react';
import { ModuleDashboard } from '@/components/shared/ModuleDashboard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { files } from '@/data/documents';

const stats = [
  { label: 'Total Files', value: String(files.length), change: '+5', trend: 'up' as const, icon: <FileText className="h-5 w-5" />, iconClass: 'bg-primary/10 text-primary' },
  { label: 'Folders', value: String(files.filter(f => f.type === 'folder').length), change: '+1', trend: 'up' as const, icon: <FolderOpen className="h-5 w-5" />, iconClass: 'bg-success/10 text-success' },
  { label: 'Shared', value: String(files.filter(f => f.shared).length), change: '+3', trend: 'up' as const, icon: <Share2 className="h-5 w-5" />, iconClass: 'bg-warning/10 text-warning' },
  { label: 'Storage Used', value: '2.4 GB', change: '+120 MB', trend: 'up' as const, icon: <HardDrive className="h-5 w-5" />, iconClass: 'bg-chart-4/10 text-chart-4' },
];

const moduleLinks = [
  { to: '/documents/files', label: 'File Manager', desc: `${files.length} files and folders` },
  { to: '/documents/shared', label: 'Shared Documents', desc: `${files.filter(f => f.shared).length} shared files` },
];

export function DocumentsDashboardPage() {
  return (
    <ModuleDashboard title="Documents Dashboard" description="File management and shared documents overview" stats={stats}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {moduleLinks.map((link) => (
          <Link key={link.to} to={link.to}>
            <Card className="card-premium cursor-pointer">
              <CardContent className="flex items-center gap-4 p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">{link.label}</p>
                  <p className="text-sm text-muted-foreground">{link.desc}</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </ModuleDashboard>
  );
}
