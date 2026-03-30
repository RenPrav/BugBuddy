import { useState, useMemo } from 'react';
import { Plus, Bug as BugIcon, Inbox } from 'lucide-react';
import { AppHeader } from '@/components/AppHeader';
import { BugCard } from '@/components/BugCard';
import { AddBugModal } from '@/components/AddBugModal';
import { DateFilter } from '@/components/DateFilter';
import { useBugs, useAddBug, useDeleteBug, useUpdateBugStatus } from '@/hooks/useBugs';
import { PRIORITY_ORDER } from '@/lib/types';
import { format } from 'date-fns';
import { toast } from 'sonner';

export default function Index() {
  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [techFilter, setTechFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState<Date | undefined>();
  const [modalOpen, setModalOpen] = useState(false);

  const { data: bugs = [], isLoading } = useBugs();
  const addBug = useAddBug();
  const deleteBug = useDeleteBug();
  const updateStatus = useUpdateBugStatus();

  const filtered = useMemo(() => {
    return bugs.filter((b) => {
      if (search && !b.title.toLowerCase().includes(search.toLowerCase())) return false;
      if (priorityFilter !== 'all' && b.priority !== priorityFilter) return false;
      if (statusFilter !== 'all' && b.status !== statusFilter) return false;
      if (techFilter !== 'all' && b.technology !== techFilter) return false;
      if (dateFilter && b.date !== format(dateFilter, 'yyyy-MM-dd')) return false;
      return true;
    }).sort((a, b) => (PRIORITY_ORDER[a.priority] ?? 99) - (PRIORITY_ORDER[b.priority] ?? 99));
  }, [bugs, search, priorityFilter, statusFilter, techFilter, dateFilter]);

  const handleAdd = (bug: Parameters<typeof addBug.mutate>[0]) => {
    addBug.mutate(bug, {
      onSuccess: () => toast.success('Bug logged successfully'),
      onError: () => toast.error('Failed to log bug'),
    });
  };

  const handleDelete = (id: number) => {
    deleteBug.mutate(id, {
      onSuccess: () => toast.success('Bug deleted'),
      onError: () => toast.error('Failed to delete bug'),
    });
  };

  const handleStatusChange = (id: number, status: string) => {
    updateStatus.mutate({ id, status }, {
      onSuccess: () => toast.success(`Status updated to ${status}`),
      onError: () => toast.error('Failed to update status'),
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <AppHeader
        search={search}
        onSearchChange={setSearch}
        priorityFilter={priorityFilter}
        onPriorityFilter={setPriorityFilter}
        statusFilter={statusFilter}
        onStatusFilter={setStatusFilter}
        techFilter={techFilter}
        onTechFilter={setTechFilter}
      />

      <main className="flex-1 container mx-auto px-4 md:px-6 py-6">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight">Bugs</h1>
            <span className="text-sm text-muted-foreground bg-secondary/80 px-2.5 py-0.5 rounded-full font-medium">
              {filtered.length}
            </span>
          </div>
          <DateFilter selectedDate={dateFilter} onDateChange={setDateFilter} />
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="glass-card p-5 h-48 animate-pulse">
                <div className="h-4 bg-muted rounded w-3/4 mb-3" />
                <div className="h-3 bg-muted rounded w-full mb-2" />
                <div className="h-3 bg-muted rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
            <div className="p-4 rounded-2xl bg-secondary/50 mb-4">
              <Inbox className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="font-semibold text-lg mb-1">No bugs found</h3>
            <p className="text-muted-foreground text-sm max-w-xs">
              {bugs.length === 0
                ? 'Start by logging your first bug with the + button below.'
                : 'Try adjusting your filters or search query.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((bug, i) => (
              <BugCard
                key={bug.id}
                bug={bug}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
                style={{ animationDelay: `${i * 50}ms` }}
              />
            ))}
          </div>
        )}
      </main>

      {/* FAB */}
      <button
        onClick={() => setModalOpen(true)}
        className="fixed bottom-6 right-6 z-40 gradient-primary text-primary-foreground p-4 rounded-2xl float-shadow hover:scale-105 active:scale-95 transition-transform animate-float"
      >
        <Plus className="h-6 w-6" />
      </button>

      {/* Modal */}
      <AddBugModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleAdd}
      />

      {/* Footer */}
      <footer className="border-t border-border/50 py-4 mt-auto">
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <BugIcon className="h-3.5 w-3.5" />
          <span>BugBuddy — Track bugs, ship fixes.</span>
        </div>
      </footer>
    </div>
  );
}
