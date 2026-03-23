import { useEffect, useRef, useState } from 'react';

const FEATURES = [
  {
    icon: 'ri-shield-check-line',
    title: 'Mediu sigur și supravegheat',
    desc: 'Spații curate, luminoase și permanent supravegheate, în care copilul se simte protejat și în confort total.',
    number: '01',
    accent: '#5BBDE0',
  },
  {
    icon: 'ri-user-heart-line',
    title: 'Cadre didactice implicate',
    desc: 'Educatoare dedicate și îngrijitoare responsabile, prezente activ în fiecare moment al zilei copilului.',
    number: '02',
    accent: '#E8C840',
  },
  {
    icon: 'ri-time-line',
    title: 'Program zilnic structurat',
    desc: 'Alternarea echilibrată a activităților educative, jocului liber, mesei, odihnei și mișcării.',
    number: '03',
    accent: '#5BBDE0',
  },
  {
    icon: 'ri-palette-line',
    title: 'Activități variate',
    desc: 'Artă, matematică, lectură, știință, dans și sport — fiecare copil găsește zona lui de explorare.',
    number: '04',
    accent: '#E8C840',
  },
  {
    icon: 'ri-seedling-line',
    title: 'Ritm individual respectat',
    desc: 'Fiecare copil progresează în propriul ritm, fără presiune și cu încredere deplină în el însuși.',
    number: '05',
    accent: '#5BBDE0',
  },
  {
    icon: 'ri-team-line',
    title: 'Parteneriat cu familia',
    desc: 'Comunicare deschisă și transparentă cu părinții, pe tot parcursul anului școlar.',
    number: '06',
    accent: '#E8C840',
  },
];

function FeatureCard({
  icon, title, desc, number, accent, delay, visible,
}: {
  icon: string; title: string; desc: string; number: string; accent: string; delay: number; visible: boolean;
}) {
  return (
    <div
      className={`relative flex flex-col gap-5 p-7 rounded-xl transition-all ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
      style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.09)', borderLeft: `3px solid ${accent}`, transitionDuration: '600ms', transitionDelay: `${delay}ms` }}
    >
      <span
        className="absolute top-6 right-6 text-[11px] tracking-widest"
        style={{ fontFamily: "'DM Sans', sans-serif", color: 'rgba(255,255,255,0.16)', fontWeight: 500 }}
      >
        {number}
      </span>

      <div
        className="w-11 h-11 flex items-center justify-center rounded-lg"
        style={{ background: `${accent}22` }}
      >
        <i className={`${icon} text-[20px]`} style={{ color: accent }} />
      </div>

      <h3
        style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '21px', fontWeight: 600, color: '#FFFFFF', lineHeight: 1.2, paddingRight: '28px' }}
      >
        {title}
      </h3>

      <p
        style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.60)', lineHeight: 1.72, fontWeight: 300 }}
      >
        {desc}
      </p>
    </div>
  );
}

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full py-24 md:py-32 relative overflow-hidden"
      style={{ background: '#162B3A' }}
      aria-labelledby="features-title"
    >
      {/* ── Large decorative background glyph ── */}
      <div
        className="absolute pointer-events-none select-none hidden lg:block"
        style={{ right: '-40px', top: '50%', transform: 'translateY(-50%)', fontSize: '480px', lineHeight: 1, color: 'rgba(91,189,224,0.03)', fontFamily: "'Cormorant Garamond', serif", fontWeight: 700 }}
        aria-hidden="true"
      >
        252
      </div>

      {/* ── Ambient blobs ── */}
      <div className="absolute pointer-events-none animate-float-b" style={{ width: '500px', height: '400px', bottom: '-100px', left: '-80px', background: 'radial-gradient(circle, rgba(75,158,192,0.18) 0%, transparent 70%)', filter: 'blur(60px)' }} />
      <div className="absolute pointer-events-none animate-float-c" style={{ width: '360px', height: '360px', top: '-60px', right: '20%', background: 'radial-gradient(circle, rgba(232,200,64,0.10) 0%, transparent 70%)', filter: 'blur(50px)' }} />

      {/* ── Dot grid overlay ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)', backgroundSize: '36px 36px', opacity: 0.20 }}
      />

      <div className="relative w-full px-4 sm:px-8 lg:px-16 max-w-[1300px] mx-auto">

        <div
          className={`mb-14 transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <span
            className="block text-[11px] uppercase tracking-[2.5px] mb-5"
            style={{ fontFamily: "'DM Sans', sans-serif", color: '#5BBDE0' }}
          >
            Ce ne definește
          </span>
          <h2
            id="features-title"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(32px, 3.8vw, 54px)', fontWeight: 600, color: '#FFFFFF', lineHeight: 1.1, maxWidth: '560px' }}
          >
            Valorile care ghidează activitatea noastră
          </h2>
          <div className="mt-5 flex items-center gap-3">
            <div className="w-12 h-[2px]" style={{ background: '#5BBDE0' }} />
            <div className="w-3 h-[2px]" style={{ background: 'rgba(91,189,224,0.4)' }} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.number} {...f} delay={i * 70} visible={visible} />
          ))}
        </div>

        {/* Contact bar */}
        <div
          className={`mt-14 transition-all duration-700 ease-out delay-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6 px-8 py-6 rounded-xl"
            style={{ background: 'rgba(91,189,224,0.08)', border: '1px solid rgba(91,189,224,0.2)' }}
          >
            <div className="flex items-center gap-3 flex-shrink-0">
              <i className="ri-phone-line text-[22px]" style={{ color: '#5BBDE0' }} />
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', color: '#FFFFFF', fontWeight: 500 }}>021/230.22.96</span>
            </div>
            <div className="hidden sm:block w-px h-8" style={{ background: 'rgba(91,189,224,0.25)' }} />
            <div className="flex items-center gap-3 flex-shrink-0">
              <i className="ri-mail-line text-[22px]" style={{ color: '#5BBDE0' }} />
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', color: '#FFFFFF', fontWeight: 500 }}>gradi252@yahoo.com</span>
            </div>
            <div className="hidden sm:block flex-1" />
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14.5px', color: 'rgba(255,255,255,0.50)', lineHeight: 1.55, fontWeight: 300 }}>
              Ne preocupă nu doar programul educațional, ci și starea de bine a fiecărui copil.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
