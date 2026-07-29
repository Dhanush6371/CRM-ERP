import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Search, Building2, Globe, MapPin, Users, Briefcase, DollarSign, ArrowLeft } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { companies } from '@/data/mock';
import type { Company } from '@/types';
import { cn } from '@/lib/utils';

export function CompaniesPage() {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Company | null>(null);
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    return companies.filter((c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.industry.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  if (selected) {
    return (
      <div>
        <button
          onClick={() => setSelected(null)}
          className="mb-4 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to companies
        </button>

        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <Building2 className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold">{selected.name}</h1>
              <p className="text-sm text-muted-foreground">{selected.industry} · Founded {selected.founded}</p>
              <div className="mt-2 flex items-center gap-2">
                <Badge variant={selected.status === 'Active' ? 'default' : 'secondary'}>
                  {selected.status}
                </Badge>
                <a href={selected.website} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-xs text-primary hover:underline">
                  <Globe className="h-3 w-3" />
                  {selected.website.replace('https://www.', '')}
                </a>
              </div>
            </div>
          </div>
          <Button>Add Deal</Button>
        </div>

        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{selected.description}</p>

        {/* Stats grid */}
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: 'Employees', value: selected.employees.toLocaleString(), icon: Users },
            { label: 'Revenue', value: `$${(selected.revenue / 1000000).toFixed(1)}M`, icon: DollarSign },
            { label: 'Contacts', value: selected.contacts, icon: Users },
            { label: 'Open Deals', value: selected.deals, icon: Briefcase },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} className="card-premium">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Icon className="h-4 w-4" />
                    <span className="text-xs">{stat.label}</span>
                  </div>
                  <p className="mt-2 text-xl font-bold">{stat.value}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Location */}
        <Card className="card-premium mt-6">
          <CardContent className="flex items-center gap-3 p-5">
            <MapPin className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm font-medium">Headquarters</p>
              <p className="text-sm text-muted-foreground">{selected.location}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Companies" description={`${companies.length} companies in your pipeline`}>
        <Button size="sm">
          <Plus className="mr-2 h-4 w-4" />
          Add Company
        </Button>
      </PageHeader>

      {/* Search */}
      <div className="relative mb-4 max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search companies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((company, i) => (
          <motion.div
            key={company.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.03 }}
          >
            <Card
              className="card-premium cursor-pointer"
              onClick={() => setSelected(company)}
            >
              <CardContent className="p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Building2 className="h-6 w-6 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{company.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{company.industry}</p>
                  </div>
                  <span className={cn('h-2 w-2 rounded-full', company.status === 'Active' ? 'bg-success' : 'bg-muted-foreground')} />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-lg bg-muted/50 p-2">
                    <p className="text-muted-foreground">Employees</p>
                    <p className="font-semibold">{company.employees.toLocaleString()}</p>
                  </div>
                  <div className="rounded-lg bg-muted/50 p-2">
                    <p className="text-muted-foreground">Revenue</p>
                    <p className="font-semibold">${(company.revenue / 1000000).toFixed(0)}M</p>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  {company.location}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted">
            <Building2 className="h-7 w-7 text-muted-foreground" />
          </div>
          <p className="mt-4 text-sm font-medium">No companies found</p>
          <p className="mt-1 text-xs text-muted-foreground">Try adjusting your search</p>
        </div>
      )}
    </div>
  );
}
