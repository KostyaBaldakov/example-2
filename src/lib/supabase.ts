import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function submitLead(data: {
  name: string;
  email: string;
  phone: string;
  source: string;
  message?: string;
}) {
  const { error } = await supabase.from('leads').insert([data]);
  if (error) throw error;
}
