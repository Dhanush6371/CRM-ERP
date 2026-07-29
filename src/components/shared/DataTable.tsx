import { useState, useMemo, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  Search, ChevronLeft, ChevronRight, MoreHorizontal, ArrowUpDown, ArrowUp, ArrowDown,
  Download, Columns, Settings2, CheckSquare, X,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { EmptyState } from './EmptyState';
import { cn } from '@/lib/utils';

export interface Column<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
  sortValue?: (row: T) => string | number;
  className?: string;
  hideOnMobile?: boolean;
  hideOnTablet?: boolean;
  sortable?: boolean;
}

type Density = 'compact' | 'normal' | 'comfortable';

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  pageSize?: number;
  searchPlaceholder?: string;
  searchKeys?: (keyof T)[];
  filterOptions?: { label: string; value: string; options: { label: string; value: string }[] }[];
  onRowClick?: (row: T) => void;
  emptyIcon?: ReactNode;
  emptyTitle?: string;
  emptyDescription?: string;
  toolbar?: ReactNode;
  bulkActions?: { label: string; icon?: ReactNode; onClick: (selectedIds: string[]) => void }[];
  exportFilename?: string;
}

export function DataTable<T extends { id: string }>({
  data, columns, pageSize = 10, searchPlaceholder = 'Search...', searchKeys,
  filterOptions, onRowClick, emptyIcon, emptyTitle = 'No records found',
  emptyDescription = 'Try adjusting your search or filters', toolbar, bulkActions, exportFilename,
}: DataTableProps<T>) {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [page, setPage] = useState(1);
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [density, setDensity] = useState<Density>('normal');
  const [showColumnToggle, setShowColumnToggle] = useState(false);
  const [hiddenColumns, setHiddenColumns] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    let result = data.filter((row) => {
      let matchSearch = true;
      if (search && searchKeys) {
        matchSearch = searchKeys.some((key) => String(row[key] ?? '').toLowerCase().includes(search.toLowerCase()));
      }
      let matchFilters = true;
      for (const [key, value] of Object.entries(filters)) {
        if (value !== 'all' && String(row[key as keyof T] ?? '') !== value) { matchFilters = false; break; }
      }
      return matchSearch && matchFilters;
    });

    if (sortKey) {
      const col = columns.find((c) => c.key === sortKey);
      if (col?.sortValue) {
        result = [...result].sort((a, b) => {
          const aVal = col.sortValue!(a);
          const bVal = col.sortValue!(b);
          if (aVal < bVal) return sortDir === 'asc' ? -1 : 1;
          if (aVal > bVal) return sortDir === 'asc' ? 1 : -1;
          return 0;
        });
      }
    }
    return result;
  }, [data, search, searchKeys, filters, sortKey, sortDir, columns]);

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);
  const visibleColumns = columns.filter((c) => !hiddenColumns.has(c.key));
  const allOnPageSelected = paginated.length > 0 && paginated.every((r) => selected.has(r.id));

  const toggleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((d) => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const toggleSelectAll = () => {
    const next = new Set(selected);
    if (allOnPageSelected) {
      paginated.forEach((r) => next.delete(r.id));
    } else {
      paginated.forEach((r) => next.add(r.id));
    }
    setSelected(next);
  };

  const toggleSelect = (id: string) => {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelected(next);
  };

  const exportCSV = () => {
    const headers = visibleColumns.map((c) => c.header).join(',');
    const rows = filtered.map((row) =>
      visibleColumns.map((c) => {
        const val = String((row as Record<string, unknown>)[c.key] ?? '');
        return `"${val.replace(/"/g, '""')}"`;
      }).join(',')
    );
    const csv = [headers, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${exportFilename ?? 'export'}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const densityPadding = density === 'compact' ? 'px-3 py-1.5' : density === 'comfortable' ? 'px-4 py-4' : 'px-4 py-3';

  return (
    <div>
      {/* Toolbar */}
      <Card className="card-premium mb-4">
        <CardContent className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder={searchPlaceholder} value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} className="pl-9" />
          </div>
          {filterOptions?.map((filter) => (
            <select key={filter.value} value={filters[filter.value] ?? 'all'} onChange={(e) => { setFilters((p) => ({ ...p, [filter.value]: e.target.value })); setPage(1); }} className="h-9 rounded-lg border bg-background px-3 text-sm outline-none transition-colors focus:border-primary">
              <option value="all">{filter.label}</option>
              {filter.options.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
          ))}

          {/* Density toggle */}
          <div className="flex items-center gap-1 rounded-lg border p-0.5">
            {(['compact', 'normal', 'comfortable'] as Density[]).map((d) => (
              <button key={d} onClick={() => setDensity(d)} className={cn('rounded-md px-2 py-1 text-xs font-medium transition-colors', density === d ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-accent')} title={`${d} density`}>
                {d === 'compact' ? 'C' : d === 'normal' ? 'N' : 'L'}
              </button>
            ))}
          </div>

          {/* Column visibility */}
          <div className="relative">
            <Button variant="outline" size="icon" className="h-9 w-9" onClick={() => setShowColumnToggle(!showColumnToggle)} title="Column visibility">
              <Columns className="h-4 w-4" />
            </Button>
            {showColumnToggle && (
              <div className="absolute right-0 top-11 z-20 w-48 rounded-xl border bg-popover p-2 shadow-lg">
                <p className="px-2 py-1 text-[10px] font-bold uppercase text-muted-foreground">Toggle Columns</p>
                {columns.map((col) => (
                  <button key={col.key} onClick={() => { const next = new Set(hiddenColumns); if (next.has(col.key)) next.delete(col.key); else next.add(col.key); setHiddenColumns(next); }} className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-accent/50">
                    <Checkbox checked={!hiddenColumns.has(col.key)} />
                    {col.header}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Export */}
          {exportFilename && (
            <Button variant="outline" size="icon" className="h-9 w-9" onClick={exportCSV} title="Export CSV">
              <Download className="h-4 w-4" />
            </Button>
          )}

          {toolbar}
        </CardContent>
      </Card>

      {/* Bulk actions bar */}
      {selected.size > 0 && bulkActions && (
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-3 flex items-center gap-3 rounded-xl border bg-primary/5 px-4 py-2.5">
          <span className="text-sm font-medium">{selected.size} selected</span>
          <div className="flex items-center gap-1.5">
            {bulkActions.map((action) => (
              <Button key={action.label} variant="outline" size="sm" onClick={() => { action.onClick([...selected]); setSelected(new Set()); }} className="gap-1.5">
                {action.icon}
                {action.label}
              </Button>
            ))}
          </div>
          <Button variant="ghost" size="sm" onClick={() => setSelected(new Set())} className="ml-auto gap-1">
            <X className="h-3.5 w-3.5" />
            Clear
          </Button>
        </motion.div>
      )}

      {/* Table */}
      <Card className="card-premium overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-muted/30 sticky top-0">
                {bulkActions && (
                  <th className="w-10 px-4 py-3">
                    <Checkbox checked={allOnPageSelected} onCheckedChange={toggleSelectAll} aria-label="Select all" />
                  </th>
                )}
                {visibleColumns.map((col) => (
                  <th key={col.key} className={cn('px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground', col.hideOnMobile && 'hidden md:table-cell', col.hideOnTablet && 'hidden lg:table-cell', col.className)}>
                    {col.sortable !== false && col.sortValue ? (
                      <button onClick={() => toggleSort(col.key)} className="flex items-center gap-1 hover:text-foreground transition-colors">
                        {col.header}
                        {sortKey === col.key ? (sortDir === 'asc' ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />) : <ArrowUpDown className="h-3 w-3 opacity-40" />}
                      </button>
                    ) : col.header}
                  </th>
                ))}
                {onRowClick && <th className="px-4 py-3" />}
              </tr>
            </thead>
            <tbody>
              {paginated.map((row) => (
                <tr key={row.id} onClick={() => onRowClick?.(row)} className={cn('border-b transition-colors last:border-0', onRowClick && 'cursor-pointer hover:bg-accent/40', selected.has(row.id) && 'bg-primary/5')}>
                  {bulkActions && (
                    <td className="px-4 py-3" onClick={(e) => { e.stopPropagation(); toggleSelect(row.id); }}>
                      <Checkbox checked={selected.has(row.id)} aria-label="Select row" />
                    </td>
                  )}
                  {visibleColumns.map((col) => (
                    <td key={col.key} className={cn(densityPadding, col.hideOnMobile && 'hidden md:table-cell', col.hideOnTablet && 'hidden lg:table-cell', col.className)}>
                      {col.render(row)}
                    </td>
                  ))}
                  {onRowClick && <td className="px-4 py-3 text-right"><MoreHorizontal className="h-4 w-4 text-muted-foreground" /></td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && <EmptyState icon={emptyIcon ?? <Search className="h-7 w-7 text-muted-foreground" />} title={emptyTitle} description={emptyDescription} />}

        {filtered.length > 0 && (
          <div className="flex items-center justify-between border-t px-4 py-3">
            <p className="text-xs text-muted-foreground">Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, filtered.length)} of {filtered.length}</p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" disabled={page === 1} onClick={() => setPage((p) => p - 1)}><ChevronLeft className="h-4 w-4" /></Button>
              <span className="text-sm font-medium">{page} / {totalPages || 1}</span>
              <Button variant="outline" size="icon" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}><ChevronRight className="h-4 w-4" /></Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
