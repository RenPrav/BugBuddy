import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Bug, PRIORITY_ORDER } from '@/lib/types';

export function useBugs() {
  return useQuery({
    queryKey: ['bugs'],
    queryFn: async (): Promise<Bug[]> => {
      const { data, error } = await supabase
        .from('bugs')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      return (data as Bug[]).sort((a, b) => 
        (PRIORITY_ORDER[a.priority] ?? 99) - (PRIORITY_ORDER[b.priority] ?? 99)
      );
    },
  });
}

export function useAddBug() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (bug: Omit<Bug, 'id' | 'created_at'>) => {
      const { error } = await supabase.from('bugs').insert(bug);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['bugs'] }),
  });
}

export function useDeleteBug() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const { error } = await supabase.from('bugs').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['bugs'] }),
  });
}

export function useUpdateBugStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }: { id: number; status: string }) => {
      const { error } = await supabase.from('bugs').update({ status }).eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['bugs'] }),
  });
}
