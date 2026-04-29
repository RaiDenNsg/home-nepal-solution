import { supabase } from './supabase'

type Result = { success: true } | { success: false; error: any }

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
    return { success: true }
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : String(err) }
  }
}

// Admin API Functions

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
    const [contacts, quotes, bookings] = await Promise.all([
      supabase.from('contacts').select('id', { count: 'exact' }),
      supabase.from('quote_requests').select('id', { count: 'exact' }),
      supabase.from('quote_requests').select('id', { count: 'exact' }).eq('status', 'pending'),
    ])

    return {
      total_contacts: contacts.count || 0,
      total_quotes: quotes.count || 0,
      pending_quotes: bookings.count || 0,
      total_bookings: 0, // Update based on your bookings table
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

    if (status) {
      query = query.eq('status', status)
    }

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

    if (status) {
      query = query.eq('status', status)
    }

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
