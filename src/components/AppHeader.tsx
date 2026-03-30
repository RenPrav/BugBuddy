import { Bug as BugIcon, Search, SlidersHorizontal, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PRIORITIES, STATUSES, TECHNOLOGIES } from '@/lib/types';
import { useState } from 'react';

interface Props {
  search: string;
  onSearchChange: (v: string) => void;
  priorityFilter: string;
  onPriorityFilter: (v: string) => void;
  statusFilter: string;
  onStatusFilter: (v: string) => void;
  techFilter: string;
  onTechFilter: (v: string) => void;
}

export function AppHeader({
  search, onSearchChange,
  priorityFilter, onPriorityFilter,
  statusFilter, onStatusFilter,
  techFilter, onTechFilter,
}: Props) {
  const [showFilters, setShowFilters] = useState(false);
  const hasFilters = priorityFilter !== 'all' || statusFilter !== 'all' || techFilter !== 'all';

  return (
    <header className="sticky top-0 z-50 glass-card !rounded-none border-x-0 border-t-0 px-4 md:px-6">
      <div className="container mx-auto flex items-center justify-between gap-4 h-16">
        {/* Logo */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="gradient-primary rounded-lg p-1.5">
            <BugIcon className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold tracking-tight">BugBuddy</span>
        </div>

        {/* Search */}
        <div className="relative flex-1 max-w-md hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search bugs..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 bg-secondary/50 border-border/50 focus:bg-card transition-colors"
          />
          {search && (
            <button onClick={() => onSearchChange('')} className="absolute right-3 top-1/2 -translate-y-1/2">
              <X className="h-3.5 w-3.5 text-muted-foreground hover:text-foreground" />
            </button>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className={`rounded-full relative ${hasFilters ? 'text-primary' : ''}`}
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal className="h-5 w-5" />
            {hasFilters && (
              <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full gradient-primary" />
            )}
          </Button>
          <ThemeToggle />
        </div>
      </div>

      {/* Mobile search */}
      <div className="sm:hidden pb-3 px-0">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search bugs..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 bg-secondary/50 border-border/50"
          />
        </div>
      </div>

      {/* Filter bar */}
      {showFilters && (
        <div className="pb-4 animate-slide-up">
          <div className="container mx-auto flex flex-wrap gap-3">
            <Select value={priorityFilter} onValueChange={onPriorityFilter}>
              <SelectTrigger className="w-[140px] bg-secondary/50">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priorities</SelectItem>
                {PRIORITIES.map((p) => (
                  <SelectItem key={p} value={p}>{p}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={onStatusFilter}>
              <SelectTrigger className="w-[140px] bg-secondary/50">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                {STATUSES.map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={techFilter} onValueChange={onTechFilter}>
              <SelectTrigger className="w-[140px] bg-secondary/50">
                <SelectValue placeholder="Technology" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Tech</SelectItem>
                {TECHNOLOGIES.map((t) => (
                  <SelectItem key={t} value={t}>{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            {hasFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  onPriorityFilter('all');
                  onStatusFilter('all');
                  onTechFilter('all');
                }}
                className="text-muted-foreground"
              >
                Clear filters
              </Button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
