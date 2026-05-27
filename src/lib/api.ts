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
  } catch (error: any) {
    console.error('Submit error:', error)
    return {
      success: false,
      error: error?.message || error?.toString() || 'Unknown error'
    }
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
  referenceImages?: File[]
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

    const { data: quote, error } = await supabase
      .from('quote_requests')
      .insert([payload])
      .select('id')
      .single()

    if (error) return { success: false, error }

    const quoteId = quote?.id

    if (data.referenceImages?.length && quoteId) {
      const paths: string[] = []

      for (const file of data.referenceImages) {
        const { path } = await uploadQuoteReference(file, quoteId)
        paths.push(path)
      }

      const { error: updateError } = await supabase
        .from('quote_requests')
        .update({ reference_image_paths: paths })
        .eq('id', quoteId)

      if (updateError) return { success: false, error: updateError }
    }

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
  reference_image_paths?: string[]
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

export async function updateQuoteStatus(id: string, status: string, storagePaths?: string[]) {
  try {
    const { error } = await supabase
      .from('quote_requests')
      .update({ status })
      .eq('id', id)

    if (error) return { success: false, error }

    if (status === 'closed' && storagePaths?.length) {
      const deleteResult = await deleteQuoteReferences(storagePaths)

      if (!deleteResult.success) return deleteResult
    }

    return { success: true }
  } catch (error) {
    return { success: false, error }
  }
}

export async function uploadQuoteReference(file: File, quoteId: string): Promise<{ path: string }> {
  const sanitized = file.name.replace(/[^a-zA-Z0-9._-]/g, '_')
  const path = `${quoteId}/${Date.now()}-${sanitized}`

  const { error } = await supabase.storage.from('quote-references').upload(path, file)

  if (error) {
    throw error
  }

  return { path }
}

export async function deleteQuoteReferences(storagePaths: string[]): Promise<Result> {
  try {
    for (const storagePath of storagePaths) {
      const { error } = await supabase.storage.from('quote-references').remove([storagePath])

      if (error) return { success: false, error }
    }

    return { success: true }
  } catch (error) {
    return { success: false, error }
  }
}

export interface Project {
  id: string
  title: string
  category: string
  image_url: string
  storage_path: string
  created_at: string
}

export async function uploadProjectImage(file: File): Promise<{ url: string; path: string }> {
  const fileName = `${Date.now()}-${file.name}`
  const filePath = `projects/${fileName}`

  const { error: uploadError } = await supabase.storage
    .from('project-images')
    .upload(filePath, file)

  if (uploadError) {
    throw uploadError
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from('project-images').getPublicUrl(filePath)

  if (!publicUrl) {
    throw new Error('Failed to get public URL for uploaded image')
  }

  return { url: publicUrl, path: filePath }
}

export async function addProject(data: {
  title: string
  category: string
  file: File
}): Promise<Result> {
  try {
    const { url, path } = await uploadProjectImage(data.file)

    const { error } = await supabase.from('projects').insert([
      {
        title: data.title,
        category: data.category,
        image_url: url,
        storage_path: path,
      },
    ])

    if (error) return { success: false, error }
    return { success: true }
  } catch (error) {
    return { success: false, error }
  }
}

export async function getProjects(): Promise<Project[] | null> {
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) return null
    return data as Project[]
  } catch (error) {
    console.error('Error fetching projects:', error)
    return null
  }
}

export async function deleteProject(id: string, storagePath: string): Promise<Result> {
  try {
    const { error: storageError } = await supabase.storage
      .from('project-images')
      .remove([storagePath])

    if (storageError) return { success: false, error: storageError }

    const { error: dbError } = await supabase
      .from('projects')
      .delete()
      .eq('id', id)

    if (dbError) return { success: false, error: dbError }
    return { success: true }
  } catch (error) {
    return { success: false, error }
  }
}