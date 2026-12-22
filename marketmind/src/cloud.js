import { createClient } from '@supabase/supabase-js';
const url = import.meta.env.VITE_SUPABASE_URL, key = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const sb = url && key ? createClient(url, key) : null;
export const aiEnabled = () => !!sb;
export async function getSession() { return (await sb.auth.getSession()).data.session; }
export const signIn = (email, password) => sb.auth.signInWithPassword({ email, password });
export const signUp = (email, password) => sb.auth.signUp({ email, password });
export const signOut = () => sb.auth.signOut();
export async function pull() { const { data, error } = await sb.from('workspaces').select('data').maybeSingle(); if (error) throw error; return data ? data.data : null; }
let t;
export function push(d) {
  if (!sb) return; clearTimeout(t);
  t = setTimeout(async () => { try { const s = await getSession(); if (!s) return; await sb.from('workspaces').upsert({ user_id: s.user.id, data: d, updated_at: new Date().toISOString() }); } catch (e) { console.error('save failed', e); } }, 800);
}
export async function aiCall(task, payload) {
  const { data, error } = await sb.functions.invoke('ai', { body: { task, payload } });
  if (error) throw error; if (data && data.error) throw new Error(data.error); return data;
}
