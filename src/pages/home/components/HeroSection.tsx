import { useEffect, useState } from 'react';

const INFO_PILLS = [
  { icon: 'ri-map-pin-2-line', text: 'Calea Dorobanților nr. 60' },
  { icon: 'ri-map-pin-2-line', text: 'Str. Venezuela nr. 6-8' },
  { icon: 'ri-time-line', text: '08:00 – 18:00' },
];

const ACTIVITY_BADGES = [
  { icon: 'ri-paint-brush-line', label: 'Artă', color: '#E8B840', top: '22%', left: '3.5%', anim: 'animate-float-a' },
  { icon: 'ri-box-3-line', label: 'Construcții', color: '#5BBDE0', top: '16%', right: '4.5%', anim: 'animate-float-b' },
  { icon: 'ri-flask-line', label: 'Știință', color: '#7CBEA0', top: '38%', right: '3.5%', anim: 'animate-float-c' },
  { icon: 'ri-user-3-line', label: 'Joc de rol', color: '#E8B840', top: '57%', right: '5.5%', anim: 'animate-float-a' },
  { icon: 'ri-book-2-line', label: 'Alfabetizare', color: '#5BBDE0', top: '52%', left: '3%', anim: 'animate-float-b' },
  { icon: 'ri-calculator-line', label: 'Matematică', color: '#A78BE8', top: '70%', right: '8%', anim: 'animate-float-c' },
  { icon: 'ri-water-flash-line', label: 'Nisip & Apă', color: '#7CBEA0', top: '67%', left: '4.5%', anim: 'animate-float-a' },
];

export default function HeroSection() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(timer);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="acasa"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* ── Background image ── */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="/images/hero-grad252-v5.webp"
          alt="Sala de clasă Grădinița Nr. 252"
          className="w-full h-full object-cover object-top"
        />
      </div>

      {/* ── Multi-layer overlay ── */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(148deg, rgba(10,26,40,0.92) 0%, rgba(18,38,52,0.55) 48%, rgba(8,20,32,0.88) 100%)' }}
      />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to top, rgba(10,26,40,0.80) 0%, transparent 55%)' }}
      />

      {/* ── Floating blobs ── */}
      <div
        className="absolute pointer-events-none animate-float-a"
        style={{ width: '760px', height: '680px', top: '-180px', right: '-160px', background: 'radial-gradient(ellipse at center, rgba(75,158,192,0.30) 0%, transparent 68%)', filter: 'blur(56px)' }}
      />
      <div
        className="absolute pointer-events-none animate-float-b"
        style={{ width: '540px', height: '440px', bottom: '-80px', left: '-60px', background: 'radial-gradient(ellipse at center, rgba(232,200,60,0.22) 0%, transparent 68%)', filter: 'blur(52px)' }}
      />
      <div
        className="absolute pointer-events-none animate-float-c"
        style={{ width: '320px', height: '320px', top: '38%', left: '6%', background: 'radial-gradient(circle, rgba(75,158,192,0.14) 0%, transparent 70%)', filter: 'blur(36px)' }}
      />

      {/* ── Dot grid ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.55) 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.04 }}
      />

      {/* ── Ring arcs ── */}
      <div className="absolute pointer-events-none hidden lg:block animate-pulse-ring" style={{ width: '520px', height: '520px', right: '-170px', top: '50%', transform: 'translateY(-50%)', border: '1px solid rgba(75,158,192,0.22)', borderRadius: '50%' }} />
      <div className="absolute pointer-events-none hidden lg:block" style={{ width: '350px', height: '350px', right: '-85px', top: '50%', transform: 'translateY(-50%)', border: '1px solid rgba(75,158,192,0.14)', borderRadius: '50%' }} />
      <div className="absolute pointer-events-none hidden lg:block" style={{ width: '200px', height: '200px', right: '-20px', top: '50%', transform: 'translateY(-50%)', border: '1px solid rgba(75,158,192,0.09)', borderRadius: '50%' }} />

      {/* ── Decorative shimmer line ── */}
      <div className="absolute hidden lg:block pointer-events-none animate-shimmer" style={{ width: '1px', height: '160px', left: '48px', top: '50%', transform: 'translateY(-50%)', background: 'linear-gradient(to bottom, transparent 0%, rgba(75,158,192,0.55) 50%, transparent 100%)' }} />

      {/* ── 7 Floating Educational Activity Badges — BIGGER — xl+ only ── */}
      {ACTIVITY_BADGES.map((badge) => (
        <div
          key={badge.label}
          className={`absolute hidden xl:flex items-center gap-3 px-5 py-3 rounded-full pointer-events-none ${badge.anim}`}
          style={{
            top: badge.top,
            left: (badge as { left?: string }).left,
            right: (badge as { right?: string }).right,
            background: 'rgba(255,255,255,0.09)',
            border: `1.5px solid ${badge.color}55`,
            backdropFilter: 'blur(14px)',
            boxShadow: `0 0 28px ${badge.color}28, 0 2px 16px rgba(0,0,0,0.18)`,
          }}
        >
          <div
            className="w-9 h-9 flex items-center justify-center rounded-full flex-shrink-0"
            style={{ background: `${badge.color}28` }}
          >
            <i className={`${badge.icon} text-[17px]`} style={{ color: badge.color }} />
          </div>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.88)', letterSpacing: '0.3px', whiteSpace: 'nowrap', fontWeight: 500 }}>
            {badge.label}
          </span>
        </div>
      ))}

      {/* ── Main Content ── */}
      <div
        className={`relative z-10 w-full flex flex-col items-center justify-center text-center px-5 sm:px-8 pt-[200px] sm:pt-[220px] lg:pt-[200px] pb-32 transition-all duration-1000 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        {/* Pre-title pill badge */}
        <div
          className="inline-flex items-center gap-2.5 mb-8 px-5 py-2.5 rounded-full"
          style={{ background: 'rgba(75,158,192,0.16)', border: '1px solid rgba(75,158,192,0.32)', backdropFilter: 'blur(8px)' }}
        >
          <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#5BBDE0' }} />
          <span className="uppercase tracking-[2.5px]" style={{ fontFamily: "'DM Sans', sans-serif", color: 'rgba(255,255,255,0.88)', fontSize: '11px' }}>
            Grădinița Nr. 252 · București
          </span>
          <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#5BBDE0' }} />
        </div>

        {/* Main headline — BIGGER, more impactful */}
        <h1
          className="text-white w-full max-w-[920px] mx-auto"
          style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(38px, 6.2vw, 82px)', lineHeight: 1.06, fontWeight: 600, letterSpacing: '-0.02em' }}
        >
          Un loc sigur și cald în care{' '}
          <br className="hidden sm:block" />
          copilul tău{' '}
          <em style={{ fontStyle: 'italic', color: '#E8C840', fontWeight: 400 }}>crește,</em>
          {' '}explorează și{' '}
          <br className="hidden lg:block" />
          se descoperă pe sine
        </h1>

        {/* Decorative rule */}
        <div className="mt-8 mb-8 flex items-center justify-center gap-3 w-full max-w-xs mx-auto">
          <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.14)' }} />
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: 'rgba(75,158,192,0.6)' }} />
          <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.14)' }} />
        </div>

        {/* Support text — BIGGER */}
        <p
          className="text-white/80 w-full max-w-[600px] mx-auto leading-relaxed"
          style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 'clamp(16px, 1.6vw, 20px)', lineHeight: 1.8, fontWeight: 300 }}
        >
          Grădinița Nr. 252 oferă un cadru educațional stabil și bine organizat, în care
          copiii vin cu plăcere, se simt în siguranță și acumulează experiențe valoroase
          de zi cu zi.
        </p>

        {/* Info pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {INFO_PILLS.map((pill) => (
            <div
              key={pill.text}
              className="flex items-center gap-2 px-4 py-2 rounded-full"
              style={{ background: 'rgba(255,255,255,0.09)', border: '1px solid rgba(255,255,255,0.18)', backdropFilter: 'blur(6px)' }}
            >
              <i className={`${pill.icon} text-[12px]`} style={{ color: '#5BBDE0' }} />
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.75)', letterSpacing: '0.2px' }}>
                {pill.text}
              </span>
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-sm sm:max-w-none">
          <button
            onClick={() => scrollTo('#despre')}
            className="cursor-pointer whitespace-nowrap w-full sm:w-auto px-10 py-4 text-white font-medium rounded-lg transition-all duration-300"
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', fontWeight: 500, background: '#4B9EC0', letterSpacing: '0.2px' }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = '#3A89AB'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = '#4B9EC0'; }}
          >
            Despre grădiniță
          </button>
          <button
            onClick={() => scrollTo('#inscrieri')}
            className="cursor-pointer whitespace-nowrap w-full sm:w-auto px-10 py-4 font-medium rounded-lg transition-all duration-300 text-white"
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', fontWeight: 400, background: 'rgba(255,255,255,0.10)', border: '1px solid rgba(255,255,255,0.28)', letterSpacing: '0.2px', backdropFilter: 'blur(6px)' }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.18)'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.10)'; }}
          >
            Informații de înscriere
          </button>
        </div>
      </div>

      {/* ── Scroll indicator — absolutely at bottom, always visible ── */}
      <div
        className={`absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 transition-all duration-1000 delay-700 ${visible ? 'opacity-60' : 'opacity-0'}`}
        style={{ pointerEvents: 'none' }}
      >
        <span className="text-white/80 uppercase tracking-[3px]" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px' }}>
          Descoperă
        </span>
        <div className="w-5 h-9 rounded-full flex items-start justify-center pt-1.5" style={{ border: '1.5px solid rgba(255,255,255,0.45)' }}>
          <div className="w-0.5 h-2.5 rounded-full animate-bounce" style={{ background: 'rgba(255,255,255,0.85)' }} />
        </div>
      </div>
    </section>
  );
}
