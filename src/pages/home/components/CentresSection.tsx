import { useEffect, useRef, useState } from 'react';

const CENTRES = [
  { icon: 'ri-paint-brush-line', label: 'Artă', desc: 'Desen, pictură, modelaj și creație liberă — locul în care copilul se exprimă vizual', color: '#E8B840', bg: 'rgba(232,184,64,0.14)' },
  { icon: 'ri-box-3-line', label: 'Construcții', desc: 'Cuburi, lego, structuri și logică spațială — gândire și imaginație în 3D', color: '#4B9EC0', bg: 'rgba(75,158,192,0.14)' },
  { icon: 'ri-user-3-line', label: 'Joc de rol', desc: 'Roluri, povești, empatie și comunicare — copiii explorează lumea prin scenarii', color: '#7CBEA0', bg: 'rgba(124,190,160,0.14)' },
  { icon: 'ri-book-2-line', label: 'Alfabetizare', desc: 'Litere, cuvinte, povești și lecturi — primii pași spre înțelegerea scrisului', color: '#4B9EC0', bg: 'rgba(75,158,192,0.14)' },
  { icon: 'ri-calculator-line', label: 'Matematică', desc: 'Numere, forme, jocuri manipulative — matematică prin experiență directă', color: '#E8B840', bg: 'rgba(232,184,64,0.14)' },
  { icon: 'ri-water-flash-line', label: 'Nisip și apă', desc: 'Explorare senzorială liberă — joc relaxant care dezvoltă concentrarea', color: '#5BBDE0', bg: 'rgba(91,189,224,0.14)' },
  { icon: 'ri-flask-line', label: 'Știință', desc: 'Observare, experimente simple și curiozitate — micii exploratori ai naturii', color: '#7CBEA0', bg: 'rgba(124,190,160,0.14)' },
];

const N = CENTRES.length;

export default function CentresSection() {
  const outerRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLElement>(null);

  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  );
  const [revealCount, setRevealCount] = useState(0);
  const [mobileVisible, setMobileVisible] = useState(false);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  /* Pinned scroll — desktop */
  useEffect(() => {
    if (isMobile) return;
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!outerRef.current) return;
        const rect = outerRef.current.getBoundingClientRect();
        const totalScrollable = outerRef.current.offsetHeight - window.innerHeight;
        if (totalScrollable <= 0) return;
        const scrolled = Math.max(0, -rect.top);
        const prog = Math.min(1, scrolled / totalScrollable);
        const count = Math.min(N, Math.floor(prog * (N + 1)));
        setRevealCount(count);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [isMobile]);

  /* Mobile intersection */
  useEffect(() => {
    if (!isMobile) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setMobileVisible(true); },
      { threshold: 0.05 }
    );
    if (mobileRef.current) observer.observe(mobileRef.current);
    return () => observer.disconnect();
  }, [isMobile]);

  /* ── MOBILE LAYOUT ── */
  if (isMobile) {
    return (
      <section
        ref={mobileRef}
        className="w-full"
        style={{ background: '#FAFAF6' }}
        aria-labelledby="centres-title-m"
      >
        <div className="relative w-full" style={{ height: '220px' }}>
          <img
            src="/images/centres-header-grad252-v2.webp"
            alt="Centre de activitate Grădinița Nr. 252"
            className="w-full h-full object-cover object-center"
            loading="lazy"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(250,250,246,0) 0%, rgba(250,250,246,0.96) 100%)' }} />
        </div>
        <div className="px-4 sm:px-8 py-12 max-w-[1300px] mx-auto">
          <span className="block text-[10.5px] uppercase tracking-[2.5px] mb-4" style={{ fontFamily: "'DM Sans', sans-serif", color: '#4B9EC0' }}>
            Organizarea spațiului
          </span>
          <h2 id="centres-title-m" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(28px,7vw,44px)', fontWeight: 600, color: '#1A2B3B', lineHeight: 1.08, marginBottom: '16px' }}>
            Mediu educațional și centre de activitate
          </h2>
          <p className="mb-10" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '17px', color: '#4E5D65', lineHeight: 1.85, fontWeight: 300 }}>
            În grădiniță, copiii învață și explorează într-un mediu bine organizat, în care centrele de activitate susțin inițiativa, curiozitatea și implicarea activă a fiecărui copil.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {CENTRES.map((c, i) => (
              <div
                key={c.label}
                className={`flex flex-col gap-4 p-6 rounded-2xl transition-all ease-out ${mobileVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'} ${i === 6 ? 'col-span-2' : ''}`}
                style={{ background: '#FFFFFF', border: '1px solid #E8F3F9', borderTop: `3px solid ${c.color}`, transitionDuration: '550ms', transitionDelay: `${i * 65}ms` }}
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-xl" style={{ background: c.bg }}>
                  <i className={`${c.icon} text-[22px]`} style={{ color: c.color }} />
                </div>
                <div>
                  <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '22px', fontWeight: 600, color: '#1A2B3B', marginBottom: '7px', lineHeight: 1.2 }}>{c.label}</h3>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14.5px', color: '#5A6B70', lineHeight: 1.65, fontWeight: 300 }}>{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* ── DESKTOP PINNED LAYOUT ── */
  const outerHeight = `calc(100vh + ${(N + 2) * 240}px)`;
  const lastRevealed = revealCount - 1;

  return (
    <div ref={outerRef} style={{ height: outerHeight }}>
      <div
        style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', background: '#FAFAF6', display: 'flex' }}
        aria-labelledby="centres-title-d"
      >
        {/* Dot pattern */}
        <div
          style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(75,158,192,0.10) 1px, transparent 1px)', backgroundSize: '38px 38px', opacity: 0.55, pointerEvents: 'none' }}
        />
        {/* Ambient glow */}
        <div
          style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 75% 65% at 75% 50%, transparent 35%, #FAFAF6 78%)', pointerEvents: 'none' }}
        />

        {/* ── LEFT PANEL ── */}
        <div
          style={{ width: '460px', flexShrink: 0, borderRight: '1px solid rgba(75,158,192,0.14)', padding: '56px 52px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '28px', position: 'relative', zIndex: 1 }}
        >
          <div>
            <span
              style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '11px', color: '#4B9EC0', textTransform: 'uppercase', letterSpacing: '2.5px', fontFamily: "'DM Sans', sans-serif", marginBottom: '20px' }}
            >
              <span style={{ display: 'inline-block', width: 24, height: 1, background: '#4B9EC0' }} />
              Organizarea spațiului
            </span>
            <h2
              id="centres-title-d"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(32px, 3vw, 52px)', fontWeight: 600, color: '#1A2B3B', lineHeight: 1.06, marginBottom: '22px' }}
            >
              Mediu educațional și centre de activitate
            </h2>

            <p
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '17px', color: '#4E5D65', lineHeight: 1.88, fontWeight: 300, marginBottom: '24px' }}
            >
              În grădiniță, copiii învață și explorează într-un mediu bine organizat, în care centrele de activitate au rolul de a susține inițiativa, curiozitatea și implicarea activă a fiecărui copil în parte.
            </p>
          </div>

          {/* Quote block */}
          <div style={{ borderLeft: '3px solid #4B9EC0', paddingLeft: '20px' }}>
            <p
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', color: '#5A6B70', lineHeight: 1.82, fontWeight: 300, fontStyle: 'italic' }}
            >
              Activitatea din aceste centre contribuie la dezvoltarea autonomiei, a creativității și a relației naturale dintre joc, învățare și experiență.
            </p>
          </div>

          {/* Reveal counter */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginTop: '4px' }}>
            <span
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '64px', fontWeight: 300, color: '#4B9EC0', lineHeight: 1, transition: 'all 0.4s ease' }}
            >
              {revealCount}
            </span>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', color: '#A8D5E8' }}>
              / {N} centre descoperite
            </span>
          </div>

          {/* Progress pills */}
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {CENTRES.map((c, i) => (
              <div
                key={c.label}
                style={{ width: i < revealCount ? '28px' : '8px', height: '8px', borderRadius: '4px', background: i < revealCount ? c.color : '#D6EEF8', transition: 'width 0.45s ease, background 0.35s ease' }}
              />
            ))}
          </div>
        </div>

        {/* ── RIGHT PANEL — progressive grid reveal with POP effect ── */}
        <div
          style={{ flex: 1, padding: '56px 56px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1, overflow: 'hidden' }}
        >
          {revealCount === 0 ? (
            <div style={{ textAlign: 'center', opacity: 0.35 }}>
              <i className="ri-mouse-line" style={{ fontSize: '42px', color: '#4B9EC0', display: 'block', marginBottom: '12px' }} />
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '15px', color: '#4B9EC0' }}>
                Continuați să derulați
              </p>
            </div>
          ) : (
            <div
              style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', width: '100%', maxWidth: '780px' }}
            >
              {CENTRES.map((c, i) => {
                const isRevealed = i < revealCount;
                const isFeatured = i === lastRevealed;

                return (
                  <div
                    key={c.label}
                    style={{
                      gridColumn: i === 6 ? 'span 2' : 'span 1',
                      opacity: isRevealed ? 1 : 0,
                      transform: isRevealed
                        ? isFeatured
                          ? 'translateY(-6px) scale(1.04)'
                          : 'translateY(0) scale(1)'
                        : 'translateY(28px) scale(0.88)',
                      transition: 'opacity 0.52s ease, transform 0.52s cubic-bezier(0.34,1.28,0.64,1), box-shadow 0.35s ease',
                      background: isFeatured ? '#FFFFFF' : '#F8FAFB',
                      border: `1px solid ${isFeatured ? c.color + '55' : '#E8F3F9'}`,
                      borderTop: `3px solid ${c.color}`,
                      borderRadius: '14px',
                      padding: '26px 22px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '14px',
                      boxShadow: isFeatured ? `0 8px 32px ${c.color}22, 0 2px 8px rgba(0,0,0,0.06)` : '0 1px 4px rgba(0,0,0,0.04)',
                      zIndex: isFeatured ? 2 : 1,
                      position: 'relative',
                    }}
                  >
                    <div
                      style={{ width: '50px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '12px', background: c.bg, flexShrink: 0 }}
                    >
                      <i className={`${c.icon}`} style={{ fontSize: '22px', color: c.color }} />
                    </div>
                    <div>
                      <div
                        style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '22px', fontWeight: 600, color: '#1A2B3B', lineHeight: 1.15, marginBottom: '8px' }}
                      >
                        {c.label}
                      </div>
                      <div
                        style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: '#5A6B70', lineHeight: 1.65, fontWeight: 300 }}
                      >
                        {c.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
