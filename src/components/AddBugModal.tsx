import { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { TECHNOLOGIES, PRIORITIES, STATUSES } from '@/lib/types';

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (bug: {
    title: string;
    description: string;
    technology: string;
    priority: string;
    status: string;
    solution: string | null;
    date: string;
    deadline: string | null;
  }) => void;
}

export function AddBugModal({ open, onClose, onSubmit }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [technology, setTechnology] = useState('');
  const [customTech, setCustomTech] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [status, setStatus] = useState('Open');
  const [solution, setSolution] = useState('');
  const [date, setDate] = useState<Date>(new Date());
  const [deadline, setDeadline] = useState<Date | undefined>();
  const [deadlineOpen, setDeadlineOpen] = useState(false);
  const [dateOpen, setDateOpen] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !technology) return;

    const finalTech = technology === 'Other' ? customTech || 'Other' : technology;
    onSubmit({
      title: title.trim(),
      description: description.trim(),
      technology: finalTech,
      priority,
      status,
      solution: solution.trim() || null,
      date: format(date, 'yyyy-MM-dd'),
      deadline: deadline ? format(deadline, 'yyyy-MM-dd') : null,
    });

    // Reset
    setTitle('');
    setDescription('');
    setTechnology('');
    setCustomTech('');
    setPriority('Medium');
    setStatus('Open');
    setSolution('');
    setDate(new Date());
    setDeadline(undefined);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-foreground/20 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-lg glass-card p-6 animate-scale-in max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold">Log a Bug</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="title">Bug Title *</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Login button not responding"
              className="mt-1.5 bg-secondary/50"
              required
            />
          </div>

          <div>
            <Label htmlFor="desc">Description</Label>
            <Textarea
              id="desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the bug..."
              className="mt-1.5 bg-secondary/50 min-h-[80px]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Technology *</Label>
              <Select value={technology} onValueChange={setTechnology}>
                <SelectTrigger className="mt-1.5 bg-secondary/50">
                  <SelectValue placeholder="Select..." />
                </SelectTrigger>
                <SelectContent>
                  {TECHNOLOGIES.map((t) => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Priority</Label>
              <Select value={priority} onValueChange={setPriority}>
                <SelectTrigger className="mt-1.5 bg-secondary/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PRIORITIES.map((p) => (
                    <SelectItem key={p} value={p}>{p}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {technology === 'Other' && (
            <div className="animate-slide-up">
              <Label htmlFor="customTech">Technology Name</Label>
              <Input
                id="customTech"
                value={customTech}
                onChange={(e) => setCustomTech(e.target.value)}
                placeholder="e.g. Rust, Go, Swift..."
                className="mt-1.5 bg-secondary/50"
              />
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Status</Label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger className="mt-1.5 bg-secondary/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STATUSES.map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Date</Label>
              <Popover open={dateOpen} onOpenChange={setDateOpen}>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full mt-1.5 justify-start bg-secondary/50 font-normal">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {format(date, 'MMM d, yyyy')}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={(d) => { if (d) { setDate(d); setDateOpen(false); } }}
                    className={cn("p-3 pointer-events-auto")}
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div>
            <Label>Deadline</Label>
            <Popover open={deadlineOpen} onOpenChange={setDeadlineOpen}>
              <PopoverTrigger asChild>
                <Button variant="outline" className={cn("w-full mt-1.5 justify-start bg-secondary/50 font-normal", !deadline && "text-muted-foreground")}>
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {deadline ? format(deadline, 'MMM d, yyyy') : 'Set deadline (optional)'}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={deadline}
                  onSelect={(d) => { setDeadline(d); setDeadlineOpen(false); }}
                  className={cn("p-3 pointer-events-auto")}
                />
              </PopoverContent>
            </Popover>
          </div>

          <div>
            <Label htmlFor="solution">Solution (optional)</Label>
            <Textarea
              id="solution"
              value={solution}
              onChange={(e) => setSolution(e.target.value)}
              placeholder="How was it fixed?"
              className="mt-1.5 bg-secondary/50 min-h-[60px]"
            />
          </div>

          <Button
            type="submit"
            disabled={!title.trim() || !technology}
            className="w-full gradient-primary text-primary-foreground font-semibold h-11"
          >
            Log Bug
          </Button>
        </form>
      </div>
    </div>
  );
}
