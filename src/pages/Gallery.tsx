import { useEffect } from "react";
import { SEO } from "@/components/SEO";

const reels = [
  "https://www.instagram.com/reel/DXhX76vFMKI/",
  "https://www.instagram.com/reel/DWJih2Ogb_6/",
  "https://www.instagram.com/reel/DWdaF91j20X/",
  "https://www.instagram.com/reel/DUclV2QgK7A/",
  "https://www.instagram.com/reel/DSKqALzEpq4/",
];

const Gallery = () => {
  useEffect(() => {
    const script = document.createElement('script')
    script.src = '//www.instagram.com/embed.js'
    script.async = true
    document.body.appendChild(script)
    return () => { document.body.removeChild(script) }
  }, [])

  return (
    <>
      <SEO
        title="Our Work | Home Nepal Solution"
        description="Real projects by our team in Kathmandu and Bhaktapur."
      />
      <section className="bg-background py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-[#102B57] via-[#17386E] to-[#0D1F3D] px-6 py-12 text-center text-white shadow-[0_20px_60px_rgba(13,31,61,0.22)] sm:px-10 sm:py-16">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-white/70">Gallery</p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Our Work</h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
              Real projects by our team in Kathmandu &amp; Bhaktapur
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {reels.map((reel) => (
              <div key={reel} className="overflow-hidden rounded-3xl border border-border bg-card shadow-card">
                <div
                  className="instagram-embed-wrapper"
                  dangerouslySetInnerHTML={{
                    __html: `
                      <blockquote class="instagram-media" data-instgrm-permalink="${reel}" data-instgrm-version="14" style="background:#FFF;border:0;border-radius:12px;box-shadow:0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15);margin:1px;max-width:540px;min-width:326px;padding:0;width:99.375%;width:-webkit-calc(100% - 2px);width:calc(100% - 2px);">
                        <div style="padding:16px;">
                          <a href="${reel}" target="_blank" rel="noopener noreferrer" style="color:#3897f0;font-family:Arial,sans-serif;font-size:14px;font-style:normal;font-weight:550;line-height:18px;text-decoration:none;">View this post on Instagram</a>
                        </div>
                      </blockquote>
                    `,
                  }}
                />
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <a
              href="https://www.instagram.com/homenepalsolution/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-[#102B57] px-6 py-3 text-sm font-semibold text-white shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#0c2347]"
            >
              Follow Us on Instagram
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Gallery;
