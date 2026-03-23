import { useEffect, useRef, useState } from 'react';

const GALLERY_ITEMS = [
  {
    src: '/images/gal-feat-grad252-1.webp',
    alt: 'Sală de grupă',
    caption: 'Sală de grupă — Calea Dorobanților',
  },
  {
    src: '/images/gal-art-grad252-2.webp',
    alt: 'Centrul de artă',
    caption: 'Centrul de Artă',
  },
  {
    src: '/images/gal-yard-grad252-3.webp',
    alt: 'Curte exterioară',
    caption: 'Spațiu de joacă exterior',
  },
  {
    src: '/images/gal-hall-grad252-4.webp',
    alt: 'Coridor',
    caption: 'Coridoare și spații comune',
  },
  {
    src: '/images/gal-read-grad252-5.webp',
    alt: 'Zonă de lectură',
    caption: 'Centrul de lectură și explorare',
  },
  {
    src: '/images/gal-rest-grad252-6.webp',
    alt: 'Camera de odihnă',
    caption: 'Camera de odihnă',
  },
];

const HERO_IMAGE = '/images/gal-hero-grad252-full.webp';

export default function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeImg, setActiveImg] = useState<number | null>(null);
  const [heroZoom, setHeroZoom] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          setTimeout(() => setHeroZoom(true), 300);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setActiveImg(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section
      id="galerie"
      ref={sectionRef}
      className="w-full"
      style={{ background: '#FFFFFF' }}
      aria-labelledby="galerie-title"
    >
      {/* ── Cinematic featured header image ── */}
      <div
        className="relative w-full overflow-hidden"
        style={{ height: 'clamp(260px, 36vw, 460px)' }}
      >
        <img
          src={HERO_IMAGE}
          alt="Spațiile Grădiniței Nr. 252 — vedere panoramică"
          className="w-full h-full object-cover object-center"
          style={{
            transform: heroZoom ? 'scale(1.04)' : 'scale(1.0)',
            transition: 'transform 8s ease-out',
          }}
          loading="lazy"
        />
        {/* Layered overlay */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, rgba(10,26,40,0.18) 0%, rgba(10,26,40,0.55) 100%)' }}
        />
        {/* Editorial text overlay */}
        <div
          className="absolute bottom-0 left-0 right-0 px-6 sm:px-16 py-8"
        >
          <div
            className={`transition-all duration-1000 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          >
            <span
              className="block text-[10px] uppercase tracking-[3px] mb-2"
              style={{ fontFamily: "'DM Sans', sans-serif", color: 'rgba(255,255,255,0.65)' }}
            >
              Grădinița Nr. 252 · Spațiile noastre
            </span>
            <h2
              id="galerie-title"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(28px, 4vw, 56px)',
                fontWeight: 600,
                color: '#FFFFFF',
                lineHeight: 1.1,
                maxWidth: '600px',
              }}
            >
              Galerie foto
            </h2>
          </div>
        </div>
      </div>

      {/* ── Section content ── */}
      <div className="w-full px-4 sm:px-8 lg:px-16 max-w-[1300px] mx-auto pt-10 pb-20 md:pb-28">

        <p
          className={`mb-8 max-w-2xl transition-all duration-700 ease-out delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 'clamp(14px, 1.2vw, 15.5px)',
            lineHeight: 1.78,
            color: '#4E5D65',
            fontWeight: 300,
          }}
        >
          Sălile de grupă, centrele de activitate și spațiile comune sunt organizate cu atenție pentru a oferi un mediu educațional sigur, curat și stimulant.
        </p>

        {/* ── Desktop grid — varied rhythm ── */}
        <div className="hidden md:grid gap-3" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
          {/* Row 1: 1 large (col-span-2) + 2 regular */}
          {[0, 1, 2].map((i) => (
            <button
              key={GALLERY_ITEMS[i].alt}
              type="button"
              onClick={() => setActiveImg(i)}
              className={`group relative rounded-lg overflow-hidden cursor-pointer text-left transition-all ease-out ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              } ${i === 0 ? 'col-span-2' : 'col-span-1'}`}
              style={{
                height: '280px',
                border: '1px solid #E4EEF5',
                transitionDuration: '600ms',
                transitionDelay: `${i * 80}ms`,
              }}
              aria-label={`Deschide imaginea: ${GALLERY_ITEMS[i].caption}`}
            >
              <img
                src={GALLERY_ITEMS[i].src}
                alt={GALLERY_ITEMS[i].alt}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.06]"
                loading="lazy"
              />
              {/* Always-visible caption bar */}
              <div
                className="absolute bottom-0 left-0 right-0 px-4 py-3"
                style={{ background: 'linear-gradient(to top, rgba(10,28,45,0.68) 0%, transparent 100%)' }}
              >
                <span
                  className="text-white text-[12.5px]"
                  style={{ fontFamily: "'DM Sans', sans-serif", letterSpacing: '0.2px' }}
                >
                  {GALLERY_ITEMS[i].caption}
                </span>
              </div>
              {/* Hover tint */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{ background: 'rgba(75,158,192,0.12)' }}
              />
            </button>
          ))}

          {/* Row 2: 2 regular + 1 large (col-span-2) */}
          {[3, 4, 5].map((i) => (
            <button
              key={GALLERY_ITEMS[i].alt}
              type="button"
              onClick={() => setActiveImg(i)}
              className={`group relative rounded-lg overflow-hidden cursor-pointer text-left transition-all ease-out ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              } ${i === 5 ? 'col-span-2' : 'col-span-1'}`}
              style={{
                height: '200px',
                border: '1px solid #E4EEF5',
                transitionDuration: '600ms',
                transitionDelay: `${i * 80}ms`,
              }}
              aria-label={`Deschide imaginea: ${GALLERY_ITEMS[i].caption}`}
            >
              <img
                src={GALLERY_ITEMS[i].src}
                alt={GALLERY_ITEMS[i].alt}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.06]"
                loading="lazy"
              />
              <div
                className="absolute bottom-0 left-0 right-0 px-4 py-2.5"
                style={{ background: 'linear-gradient(to top, rgba(10,28,45,0.65) 0%, transparent 100%)' }}
              >
                <span
                  className="text-white text-[12px]"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {GALLERY_ITEMS[i].caption}
                </span>
              </div>
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{ background: 'rgba(75,158,192,0.12)' }}
              />
            </button>
          ))}
        </div>

        {/* ── Mobile grid ── */}
        <div className="md:hidden grid grid-cols-2 gap-3">
          {GALLERY_ITEMS.map((item, i) => (
            <button
              key={item.alt}
              type="button"
              onClick={() => setActiveImg(i)}
              className={`group relative rounded-lg overflow-hidden cursor-pointer text-left transition-all ease-out ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              } ${i === 0 ? 'col-span-2' : ''}`}
              style={{
                height: i === 0 ? '200px' : '150px',
                border: '1px solid #E4EEF5',
                transitionDuration: '600ms',
                transitionDelay: `${i * 60}ms`,
              }}
              aria-label={`Deschide imaginea: ${item.caption}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover object-top"
                loading="lazy"
              />
              <div
                className="absolute bottom-0 left-0 right-0 px-3 py-2"
                style={{ background: 'linear-gradient(to top, rgba(10,28,45,0.65) 0%, transparent 100%)' }}
              >
                <span className="text-white text-[11px]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  {item.caption}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ── Lightbox ── */}
      {activeImg !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          style={{ background: 'rgba(8,22,35,0.94)' }}
          onClick={() => setActiveImg(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Imagine mărită"
        >
          <button
            type="button"
            className="absolute top-4 right-5 text-white/80 hover:text-white cursor-pointer z-10"
            style={{ fontSize: '28px' }}
            onClick={() => setActiveImg(null)}
            aria-label="Închide"
          >
            <i className="ri-close-line" />
          </button>

          <div
            className="relative w-full rounded-lg overflow-hidden"
            style={{ maxWidth: '920px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={GALLERY_ITEMS[activeImg].src}
              alt={GALLERY_ITEMS[activeImg].alt}
              className="w-full object-cover rounded-lg"
              style={{ maxHeight: '82vh' }}
            />
            <div
              className="absolute bottom-0 left-0 right-0 px-6 py-5"
              style={{ background: 'linear-gradient(to top, rgba(10,28,45,0.80) 0%, transparent 100%)' }}
            >
              <p className="text-white text-[14px]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                {GALLERY_ITEMS[activeImg].caption}
              </p>
            </div>
          </div>

          <button
            type="button"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white cursor-pointer"
            style={{ fontSize: '40px' }}
            onClick={(e) => { e.stopPropagation(); setActiveImg((activeImg - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length); }}
            aria-label="Imaginea anterioară"
          >
            <i className="ri-arrow-left-s-line" />
          </button>
          <button
            type="button"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 text-white/70 hover:text-white cursor-pointer"
            style={{ fontSize: '40px' }}
            onClick={(e) => { e.stopPropagation(); setActiveImg((activeImg + 1) % GALLERY_ITEMS.length); }}
            aria-label="Imaginea următoare"
          >
            <i className="ri-arrow-right-s-line" />
          </button>
        </div>
      )}
    </section>
  );
}
