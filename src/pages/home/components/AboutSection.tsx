import { useEffect, useRef, useState } from 'react';

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.10 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="despre"
      ref={sectionRef}
      className="w-full overflow-hidden"
      style={{ background: '#FFFFFF' }}
      aria-labelledby="despre-title"
    >
      {/* ── Top accent stripe ── */}
      <div className="w-full h-[3px]" style={{ background: 'linear-gradient(to right, #4B9EC0, #E8C840, #4B9EC0)' }} />

      <div className="w-full px-4 sm:px-8 lg:px-16 max-w-[1300px] mx-auto py-20 md:py-28">

        {/* Section eyebrow */}
        <div
          className={`mb-10 transition-all duration-700 ease-out ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span
            className="inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[2.5px]"
            style={{ fontFamily: "'DM Sans', sans-serif", color: '#4B9EC0' }}
          >
            <span className="w-6 h-px" style={{ background: '#4B9EC0', display: 'inline-block' }} />
            Despre noi
          </span>
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-12 lg:gap-16 items-start">

          {/* ── Left: editorial text block ── */}
          <div
            className={`relative transition-all duration-700 ease-out delay-100 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Large decorative quotation mark */}
            <div
              className="absolute select-none pointer-events-none"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '220px',
                lineHeight: 1,
                color: '#4B9EC0',
                opacity: 0.055,
                top: '-48px',
                left: '-16px',
                fontWeight: 700,
              }}
              aria-hidden="true"
            >
              "
            </div>

            {/* Title */}
            <h2
              id="despre-title"
              className="relative"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(30px, 3.6vw, 52px)',
                fontWeight: 600,
                color: '#1A2B3B',
                lineHeight: 1.12,
                maxWidth: '540px',
                marginBottom: '28px',
              }}
            >
              Despre grădiniță
            </h2>

            {/* Pull-quote — first paragraph styled as editorial lead */}
            <div
              className="relative pl-5 mb-7"
              style={{ borderLeft: '3px solid #4B9EC0' }}
            >
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 'clamp(18px, 1.9vw, 22px)',
                  lineHeight: 1.62,
                  color: '#1A2B3B',
                  fontWeight: 500,
                  fontStyle: 'italic',
                }}
              >
                Grădinița Nr. 252 este o grădiniță de stat cu tradiție îndelungată în București,
                cu două locații — Calea Dorobanților nr. 60 și Strada Venezuela nr. 6-8.
              </p>
            </div>

            {/* Body text */}
            <p
              className="mb-6"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 'clamp(14.5px, 1.3vw, 16.5px)',
                lineHeight: 1.82,
                color: '#3A4C57',
                fontWeight: 300,
              }}
            >
              Copiii vin cu plăcere, se simt în siguranță și iubiți, învață lucruri interesante
              în propriul ritm, iar experiențele trăite zi de zi stau la baza dezvoltării lor personale.
            </p>

            <p
              className="mb-8"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 'clamp(14px, 1.2vw, 16px)',
                lineHeight: 1.82,
                color: '#4E5D65',
                fontWeight: 300,
              }}
            >
              Programul zilnic, activitățile pe domenii experiențiale și centrele de activitate sunt
              organizate astfel încât fiecare copil să aibă un fundament solid de cunoștințe,
              atitudini și aptitudini — într-un climat cald, calm și echilibrat.
            </p>

            {/* Trust icons row */}
            <div className="flex flex-col sm:flex-row gap-5">
              {[
                { icon: 'ri-shield-check-line', text: 'Mediu sigur și supravegheat permanent' },
                { icon: 'ri-heart-line', text: 'Climat emoțional cald și respectuos' },
                { icon: 'ri-book-open-line', text: 'Program educațional structurat' },
              ].map((item) => (
                <div
                  key={item.icon}
                  className="flex items-start gap-3 flex-1"
                >
                  <div
                    className="w-8 h-8 flex items-center justify-center rounded flex-shrink-0 mt-0.5"
                    style={{ background: '#EBF5FB' }}
                  >
                    <i className={`${item.icon} text-[14px]`} style={{ color: '#4B9EC0' }} />
                  </div>
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '13px',
                      color: '#3A4C57',
                      lineHeight: 1.55,
                    }}
                  >
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: stacked images with editorial treatment ── */}
          <div
            className={`relative flex flex-col gap-4 transition-all duration-700 ease-out delay-250 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Main image */}
            <div
              className="relative w-full rounded-lg overflow-hidden"
              style={{ height: 'clamp(240px, 30vw, 320px)' }}
            >
              <img
                src="/images/about-grad252-v2.webp"
                alt="Copii în activitate educațională la Grădinița Nr. 252"
                className="w-full h-full object-cover object-top"
                loading="lazy"
              />
              {/* Blue tint overlay — subtle */}
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(135deg, rgba(75,158,192,0.08) 0%, transparent 60%)' }}
              />
            </div>

            {/* Bottom text caption */}
            <div
              className="px-5 py-4 rounded-lg"
              style={{ background: '#EBF5FB', border: '1px solid #C8E4F2' }}
            >
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 'clamp(13.5px, 1.1vw, 15px)',
                  lineHeight: 1.72,
                  color: '#3A4C57',
                  fontWeight: 300,
                  fontStyle: 'italic',
                }}
              >
                Activitatea educațională este structurată pentru a susține inițiativa copilului,
                curiozitatea naturală și participarea activă — cu respectul față de ritmul individual.
              </p>
            </div>

            {/* Yellow accent dot decoration */}
            <div
              className="absolute pointer-events-none hidden lg:block"
              style={{
                width: '80px',
                height: '80px',
                bottom: '80px',
                right: '-20px',
                backgroundImage: 'radial-gradient(circle, #E8C840 1.5px, transparent 1.5px)',
                backgroundSize: '12px 12px',
                opacity: 0.45,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
