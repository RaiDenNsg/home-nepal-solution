import { Film, Instagram } from "lucide-react";
import { SEO } from "@/components/SEO";

const reels = [
  "https://www.instagram.com/reel/DXhX76vFMKI/",
  "https://www.instagram.com/reel/DWJih2Ogb_6/",
  "https://www.instagram.com/reel/DWdaF91j20X/",
  "https://www.instagram.com/reel/DUclV2QgK7A/",
  "https://www.instagram.com/reel/DSKqALzEpq4/",
];

const Gallery = () => {
  return (
    <>
      <SEO
        title="Our Work | Home Nepal Solution"
        description="Real projects by our team in Kathmandu and Bhaktapur."
      />
      <section className="bg-[#F8FAFB] py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-[#102B57] via-[#17386E] to-[#0D1F3D] px-6 py-12 text-center text-white shadow-[0_20px_60px_rgba(13,31,61,0.22)] sm:px-10 sm:py-16">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-white/70">Gallery</p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Our Work</h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
              Real projects by our team in Kathmandu &amp; Bhaktapur
            </p>
          </div>

          <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm sm:px-10 sm:py-14">
            <Film className="mx-auto h-16 w-16 text-cyan-500 sm:h-20 sm:w-20" strokeWidth={1.75} />
            <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">See Our Work in Action</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              We document every project on Instagram. Follow us to see real renovations, construction work, and interior designs by our team in Kathmandu &amp; Bhaktapur.
            </p>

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

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <span className="inline-flex items-center rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">5+ Reels Posted</span>
              <span className="inline-flex items-center rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">Real Projects</span>
              <span className="inline-flex items-center rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">Updated Weekly</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Gallery;
