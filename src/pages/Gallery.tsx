import { Film, Instagram } from "lucide-react";
import { SEO } from "@/components/SEO";
import { useEffect, useState } from "react";
import { getProjects, Project } from "@/lib/api";

const Gallery = () => {
  const [projects, setProjects] = useState<Project[] | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchProjects()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function fetchProjects() {
    setLoading(true)
    try {
      const data = await getProjects()
      setProjects(data)
    } catch (err) {
      console.error('Error fetching projects:', err)
      setProjects(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <SEO
        title="Our Work | Home Nepal Solution"
        description="Real projects by our team in Kathmandu, Bhaktapur & Lalitpur."
      />
      <section className="bg-[#F8FAFB] py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-[#102B57] via-[#17386E] to-[#0D1F3D] px-6 py-12 text-center text-white shadow-[0_20px_60px_rgba(13,31,61,0.22)] sm:px-10 sm:py-16">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-white/70">Gallery</p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Our Work</h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
              Real projects by our team in Kathmandu, Bhaktapur &amp; Lalitpur
            </p>
          </div>

          {/* Projects grid or fallback CTA */}
          <div className="mx-auto max-w-7xl">
            {loading && (
              <div className="flex items-center justify-center py-12">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-t-cyan-500 border-slate-200" />
              </div>
            )}

            {!loading && projects && projects.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((p) => (
                  <div key={p.id} className="overflow-hidden rounded-lg border bg-white">
                    <img src={p.image_url} alt={p.title} className="w-full h-[250px] object-cover" />
                    <div className="p-4">
                      <h3 className="font-semibold text-lg">{p.title}</h3>
                      <div className="mt-2 inline-block px-2 py-1 text-sm font-medium rounded" style={{ backgroundColor: '#00B4D8', color: '#012031' }}>{p.category}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!loading && (!projects || projects.length === 0) && (
              <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm sm:px-10 sm:py-14">
                <Film className="mx-auto h-16 w-16 text-cyan-500 sm:h-20 sm:w-20" strokeWidth={1.75} />
                <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">See Our Work in Action</h2>
                <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                  We document every project on Instagram. Follow us to see real renovations, construction work, and interior designs by our team in Kathmandu, Bhaktapur &amp; Lalitpur.
                </p>

                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <span className="inline-flex items-center rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">5+ Reels Posted</span>
                  <span className="inline-flex items-center rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">Real Projects</span>
                  <span className="inline-flex items-center rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">Updated Weekly</span>
                </div>
              </div>
            )}

            {/* Always show Follow button */}
            <div className="mt-8 flex justify-center">
              <a
                href="https://www.instagram.com/homenepalsolution/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#102B57] px-8 py-4 text-base font-semibold text-white shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#0c2347]"
              >
                <Instagram className="h-5 w-5" />
                Follow @homenepalsolution on Instagram
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Gallery;
