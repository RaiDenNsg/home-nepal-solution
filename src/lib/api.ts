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
