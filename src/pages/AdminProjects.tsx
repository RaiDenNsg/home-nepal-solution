import React, { useEffect, useState } from 'react'
import { addProject, deleteProject, getProjects, Project } from '../lib/api'

const NAVY = '#1B3A6B'
const CYAN = '#00B4D8'

export const AdminProjects = () => {
  const [projects, setProjects] = useState<Project[] | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Structural & Construction')
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchProjects()
  }, [])

  async function fetchProjects() {
    const data = await getProjects()
    setProjects(data)
  }

  function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0] ?? null
    if (!f) {
      setFile(null)
      setPreview(null)
      return
    }

    const allowed = ['image/jpeg', 'image/png', 'image/webp']
    if (!allowed.includes(f.type)) {
      alert('Only JPG, PNG or WEBP images are allowed')
      return
    }

    setFile(f)
    setPreview(URL.createObjectURL(f))
  }

  async function handleSubmit(e?: React.FormEvent) {
    e?.preventDefault()
    if (!title || !category || !file) return alert('Please fill all fields and select an image')

    setLoading(true)
    try {
      const res = await addProject({ title, category, file })
      if (!res.success) {
        alert('Upload failed: ' + JSON.stringify(res.error))
      } else {
        // refresh list
        await fetchProjects()
        setShowForm(false)
        setTitle('')
        setCategory('Structural & Construction')
        setFile(null)
        setPreview(null)
      }
    } catch (err) {
      console.error(err)
      alert('Upload error')
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(p: Project) {
    const ok = window.confirm('Delete this project? This will remove the image and record.')
    if (!ok) return

    // Optimistic UI remove
    const prev = projects
    setProjects(projects?.filter((x) => x.id !== p.id) ?? null)

    const res = await deleteProject(p.id, p.storage_path)
    if (!res.success) {
      alert('Delete failed: ' + JSON.stringify(res.error))
      setProjects(prev)
    }
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Projects</h1>
          <p className="text-sm text-gray-600">Manage gallery projects</p>
        </div>

        <div>
          <button
            onClick={() => setShowForm((s) => !s)}
            style={{ backgroundColor: NAVY }}
            className="text-white px-4 py-2 rounded"
          >
            Add New Project
          </button>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-6 p-4 border rounded shadow-sm">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium">Title</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-1 block w-full rounded border px-3 py-2"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1 block w-full rounded border px-3 py-2"
              >
                <option>Structural & Construction</option>
                <option>Windows, Doors & Glass</option>
                <option>Interior & Finishing</option>
                <option>Essential Services</option>
                <option>Roofing & Waterproofing</option>
              </select>
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium">Image</label>
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.webp"
              onChange={onFileChange}
              className="mt-1"
            />

            {preview && (
              <div className="mt-3">
                <p className="text-sm text-gray-600">Preview</p>
                <img src={preview} alt="preview" className="mt-2 max-h-48 object-cover rounded" />
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 mt-4">
            <button
              type="submit"
              disabled={loading}
              style={{ backgroundColor: CYAN }}
              className="text-white px-4 py-2 rounded"
            >
              {loading ? 'Uploading...' : 'Upload Project'}
            </button>

            <button
              type="button"
              onClick={() => {
                setShowForm(false)
                setTitle('')
                setCategory('Structural & Construction')
                setFile(null)
                setPreview(null)
              }}
              className="px-4 py-2 rounded border"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div>
        {(!projects || projects.length === 0) && (
          <div className="p-8 text-center text-gray-600 border rounded">No projects yet. Add your first project above.</div>
        )}

        {projects && projects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map((p) => (
              <div key={p.id} className="border rounded overflow-hidden shadow-sm">
                <img src={p.image_url} alt={p.title} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{p.title}</h3>
                    <span className="text-xs px-2 py-1 rounded" style={{ backgroundColor: '#eef6fb', color: NAVY }}>
                      {p.category}
                    </span>
                  </div>

                  <p className="text-sm text-gray-500 mt-2">{new Date(p.created_at).toLocaleString()}</p>

                  <div className="mt-3 flex justify-end">
                    <button
                      onClick={() => handleDelete(p)}
                      className="text-white px-3 py-1 rounded"
                      style={{ backgroundColor: '#dc2626' }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
