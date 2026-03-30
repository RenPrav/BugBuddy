export interface Bug {
  id: number;
  title: string;
  description: string;
  technology: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Open' | 'In Progress' | 'Fixed' | 'Closed';
  solution: string | null;
  date: string;
  deadline: string | null;
  created_at: string;
}

export const TECHNOLOGIES = ['Java', 'Python', 'JavaScript', 'React', 'SQL', 'Other'] as const;
export const PRIORITIES = ['Low', 'Medium', 'High', 'Critical'] as const;
export const STATUSES = ['Open', 'In Progress', 'Fixed', 'Closed'] as const;

export const PRIORITY_ORDER: Record<string, number> = {
  Critical: 0,
  High: 1,
  Medium: 2,
  Low: 3,
};
