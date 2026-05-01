import { supabase } from './supabase'

type Result = { success: true } | { success: false; error: any }

const notifyAdmin = async (type: 'contact' | 'quote', data: any) => {
  try {
    await supabase.functions.invoke('notify-admin', {
      body: { type, data }
    })
  } catch (err) {
    console.error('Notification failed:', err)
  }
}

export async function submitContact(data: {
  name: string
  phone?: string
  email?: string
  service_category?: string
  message?: string
}): Promise<Result> {
  try {
    const payload = {
      name: data.name,
      phone: data.phone ?? null,
      email: data.email ?? null,
      service_category: data.service_category ?? null,
      message: data.message ?? null,
    }

    const { error } = await supabase.from('contacts').insert([payload])
    if (error) return { success: false, error }

    await notifyAdmin('contact', data)
    return { success: true }
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : String(err) }
  }
}

export async function submitQuote(data: {
  name: string
  phone?: string
  email?: string
  location?: string
  services?: string[]
  budget_range?: string
  timeline?: string
  description?: string
}): Promise<Result> {
  try {
    const payload = {
      name: data.name,
      phone: data.phone ?? null,
      email: data.email ?? null,
      location: data.location ?? null,
      services: data.services ?? null,
      budget_range: data.budget_range ?? null,
      timeline: data.timeline ?? null,
      description: data.description ?? null,
    }

    const { error } = await supabase.from('quote_requests').insert([payload])
    if (error) return { success: false, error }

    await notifyAdmin('quote', data)
    return { success: true }
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : String(err) }
  }
}

export interface Contact {
  id: string
  name: string
  phone?: string
  email?: string
  service_category?: string
  message?: string
  status?: string
  created_at: string
}

export interface Quote {
  id: string
  name: string
  phone?: string
  email?: string
  location?: string
  services?: string[]
  budget_range?: string
  timeline?: string
  description?: string
  status?: string
  created_at: string
}

export interface DashboardStats {
  total_contacts: number
  total_quotes: number
  pending_quotes: number
  total_bookings: number
}

export async function getDashboardStats(): Promise<DashboardStats | null> {
  try {
    const [contacts, quotes, pending] = await Promise.all([
      supabase.from('contacts').select('id', { count: 'exact' }),
      supabase.from('quote_requests').select('id', { count: 'exact' }),
      supabase.from('quote_requests').select('id', { count: 'exact' }).eq('status', 'pending'),
    ])

    return {
      total_contacts: contacts.count || 0,
      total_quotes: quotes.count || 0,
      pending_quotes: pending.count || 0,
      total_bookings: 0,
    }
  } catch (error) {
    console.error('Error fetching dashboard stats:', error)
    return null
  }
}

export async function getRecentContacts(limit = 5) {
  try {
    const { data, error } = await supabase
      .from('contacts')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit)

    if (error) return null
    return data as Contact[]
  } catch (error) {
    console.error('Error fetching recent contacts:', error)
    return null
  }
}

export async function getRecentQuotes(limit = 5) {
  try {
    const { data, error } = await supabase
      .from('quote_requests')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit)

    if (error) return null
    return data as Quote[]
  } catch (error) {
    console.error('Error fetching recent quotes:', error)
    return null
  }
}

export async function getAllContacts(status?: string) {
  try {
    let query = supabase
      .from('contacts')
      .select('*')
      .order('created_at', { ascending: false })

    if (status) query = query.eq('status', status)

    const { data, error } = await query
    if (error) return null
    return data as Contact[]
  } catch (error) {
    console.error('Error fetching contacts:', error)
    return null
  }
}

export async function getAllQuotes(status?: string) {
  try {
    let query = supabase
      .from('quote_requests')
      .select('*')
      .order('created_at', { ascending: false })

    if (status) query = query.eq('status', status)

    const { data, error } = await query
    if (error) return null
    return data as Quote[]
  } catch (error) {
    console.error('Error fetching quotes:', error)
    return null
  }
}

export async function updateContactStatus(id: string, status: string) {
  try {
    const { error } = await supabase
      .from('contacts')
      .update({ status })
      .eq('id', id)

    if (error) return { success: false, error }
    return { success: true }
  } catch (error) {
    return { success: false, error }
  }
}

export async function updateQuoteStatus(id: string, status: string) {
  try {
    const { error } = await supabase
      .from('quote_requests')
      .update({ status })
      .eq('id', id)

    if (error) return { success: false, error }
    return { success: true }
  } catch (error) {
    return { success: false, error }
  }
}