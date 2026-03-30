import { Bug, STATUSES } from '@/lib/types';
import { Calendar, Clock, Trash2, Wrench } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { format } from 'date-fns';
import { useState } from 'react';

interface Props {
  bug: Bug;
  onDelete: (id: number) => void;
  onStatusChange: (id: number, status: string) => void;
  style?: React.CSSProperties;
}

const priorityClass: Record<string, string> = {
  Critical: 'priority-critical',
  High: 'priority-high',
  Medium: 'priority-medium',
  Low: 'priority-low',
};

const statusClass: Record<string, string> = {
  Open: 'status-open',
  'In Progress': 'status-in-progress',
  Fixed: 'status-fixed',
  Closed: 'status-closed',
};

export function BugCard({ bug, onDelete, onStatusChange, style }: Props) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = () => {
    setDeleting(true);
    setTimeout(() => onDelete(bug.id), 300);
  };

  return (
    <div
      className={`glass-card p-5 flex flex-col gap-3 animate-fade-in ${deleting ? 'animate-fade-out' : ''}`}
      style={style}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold text-card-foreground leading-snug line-clamp-2 flex-1">
          {bug.title}
        </h3>
        <button
          onClick={handleDelete}
          className="shrink-0 p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {/* Description */}
      {bug.description && (
        <p className="text-sm text-muted-foreground line-clamp-2">{bug.description}</p>
      )}

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${priorityClass[bug.priority]}`}>
          {bug.priority}
        </span>
        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusClass[bug.status]}`}>
          {bug.status}
        </span>
        <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
          {bug.technology}
        </span>
      </div>

      {/* Solution */}
      {bug.solution && (
        <div className="flex items-start gap-2 bg-emerald-500/5 rounded-lg p-3 border border-emerald-500/10">
          <Wrench className="h-3.5 w-3.5 text-emerald-500 mt-0.5 shrink-0" />
          <p className="text-xs text-emerald-600 dark:text-emerald-400 line-clamp-2">{bug.solution}</p>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-1 border-t border-border/50 mt-auto">
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {format(new Date(bug.date), 'MMM d')}
          </span>
          {bug.deadline && (
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {format(new Date(bug.deadline), 'MMM d')}
            </span>
          )}
        </div>

        <Select
          value={bug.status}
          onValueChange={(v) => onStatusChange(bug.id, v)}
        >
          <SelectTrigger className="h-7 w-[110px] text-xs bg-secondary/50 border-border/50">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {STATUSES.map((s) => (
              <SelectItem key={s} value={s} className="text-xs">{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
