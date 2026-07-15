"use server";

import { supabase } from '@/lib/supabase';

// These actions can be called from Client Components using Next.js Server Actions

export async function getActiveAnnouncement() {
  const { data, error } = await supabase
    .from('moving_announcements')
    .select('text')
    .eq('is_active', true)
    .single();

  if (error) {
    console.error('Error fetching announcement:', error);
    return null;
  }
  return data?.text;
}

export async function getRecentEvents() {
  const { data, error } = await supabase
    .from('school_events')
    .select('*')
    .order('event_date', { ascending: true })
    .limit(3);

  if (error) {
    console.error('Error fetching events:', error);
    return [];
  }
  return data;
}

export async function submitAdmission(formData: any) {
  const { data, error } = await supabase
    .from('admission_submissions')
    .insert([formData]);

  if (error) {
    console.error('Error submitting admission:', error);
    return { success: false, error };
  }
  return { success: true, data };
}

export async function submitComplaint(formData: any) {
  const { data, error } = await supabase
    .from('complaints')
    .insert([formData]);

  if (error) {
    console.error('Error submitting complaint:', error);
    return { success: false, error };
  }
  return { success: true, data };
}
