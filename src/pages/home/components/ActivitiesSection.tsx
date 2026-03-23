import { useEffect, useRef, useState } from 'react';

const EDUCATIONAL_ACTIVITIES = [
  { icon: 'ri-vip-crown-line', text: 'Vizionări de spectacole (teatru, circ, operetă)', num: '01' },
  { icon: 'ri-museum-line', text: 'Vizite la muzee', num: '02' },
  { icon: 'ri-map-2-line', text: 'Excursii', num: '03' },
  { icon: 'ri-tent-line', text: 'Tabere', num: '04' },
  { icon: 'ri-award-line', text: 'Participare la concursuri naționale și internaționale', num: '05' },
  { icon: 'ri-group-line', text: 'Activități cu școlari din unități partenere', num: '06' },
  { icon: 'ri-building-4-line', text: 'Activități în parteneriat cu instituții locale', num: '07' },
  { icon: 'ri-heart-add-line', text: 'Acțiuni de caritate', num: '08' },
];

const OPTIONAL_ACTIVITIES = [
  {
    icon: 'ri-global-line',
    title: 'Limba engleză',
    desc: 'Introducere în comunicarea în limba engleză prin joc, povești și cântece potrivite vârstei',
    color: '#4B9EC0',
    bg: 'rgba(75,158,192,0.15)',
  },
  {
    icon: 'ri-music-2-line',
    title: 'Dans modern',
    desc: 'Exprimare corporală, ritm și coordonare — copiii descoperă bucuria mișcării prin dans',
    color: '#E8B840',
    bg: 'rgba(232,184,64,0.15)',
  },
  {
    icon: 'ri-football-line',
    title: 'Activități sportive',
    desc: 'Mișcare organizată, jocuri de echipă, spirit sportiv și energie pozitivă',
    color: '#7CBEA0',
    bg: 'rgba(124,190,160,0.15)',
  },
  {
    icon: 'ri-medal-line',
    title: 'Gimnastică',
    desc: 'Dezvoltare motrică, flexibilitate, echilibru și postură corectă din timp',
    color: '#E8B840',
    bg: 'rgba(232,184,64,0.15)',
  },
];

export default function ActivitiesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full"
      style={{ background: '#FAFAF6' }}
      aria-labelledby="activities-title"
    >
      {/* ═══ Part 1: Educational activities ═══ */}
      <div className="w-full px-4 sm:px-8 lg:px-16 max-w-[1300px] mx-auto pt-20 md:pt-28 pb-16 relative overflow-hidden">

        {/* Ambient decorative icons */}
        <div className="absolute top-16 right-6 pointer-events-none hidden lg:block" style={{ opacity: 0.055 }}>
          <i className="ri-vip-crown-line" style={{ fontSize: '140px', color: '#4B9EC0' }} />
        </div>
        <div className="absolute bottom-16 left-6 pointer-events-none hidden lg:block" style={{ opacity: 0.05 }}>
          <i className="ri-map-2-line" style={{ fontSize: '100px', color: '#E8B840' }} />
        </div>

        {/* Header */}
        <div
          className={`mb-14 relative transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <span
            className="inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[2.5px] mb-5"
            style={{ fontFamily: "'DM Sans', sans-serif", color: '#4B9EC0' }}
          >
            <span className="w-6 h-px inline-block" style={{ background: '#4B9EC0' }} />
            Experiențe și activități
          </span>
          <h2
            id="activities-title"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(30px, 3.8vw, 56px)', fontWeight: 600, color: '#1A2B3B', lineHeight: 1.08, maxWidth: '700px' }}
          >
            Activități educative și experiențe care completează dezvoltarea copilului
          </h2>
          <div className="mt-5 flex items-center gap-3">
            <div className="w-10 h-[2px]" style={{ background: '#4B9EC0' }} />
            <div className="w-2 h-[2px]" style={{ background: '#A8D5E8' }} />
          </div>
        </div>

        {/* Content: image + editorial list */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-12 lg:gap-16 items-start transition-all duration-700 ease-out delay-150 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          {/* Left: image + intro text */}
          <div className="flex flex-col gap-6">
            <div
              className="relative w-full rounded-2xl overflow-hidden"
              style={{ height: 'clamp(280px, 32vw, 420px)' }}
            >
              <img
                src="/images/activities-field-v5.webp"
                alt="Copii în activități educative"
                className="w-full h-full object-cover object-top"
                loading="lazy"
              />
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to bottom, transparent 50%, rgba(10,26,40,0.42) 100%)' }}
              />
              {/* Floating badge on image */}
              <div
                className="absolute bottom-5 left-5 flex items-center gap-2.5 px-4 py-2.5 rounded-full"
                style={{ background: 'rgba(255,255,255,0.20)', border: '1px solid rgba(255,255,255,0.36)', backdropFilter: 'blur(10px)' }}
              >
                <i className="ri-star-line text-[14px]" style={{ color: '#E8C840' }} />
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: '#FFFFFF', fontWeight: 500 }}>
                  8 tipuri de experiențe
                </span>
              </div>
            </div>
            <p
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 'clamp(15px, 1.3vw, 17px)', lineHeight: 1.85, color: '#4E5D65', fontWeight: 300 }}
            >
              Copiii participă la activități și experiențe menite să încurajeze descoperirea, creativitatea, socializarea și spiritul de echipă. Acestea completează activitatea zilnică și aduc varietate, implicare și bucurie în programul educațional.
            </p>
          </div>

          {/* Right: numbered editorial list — MUCH BIGGER TEXT */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {EDUCATIONAL_ACTIVITIES.map((act, i) => (
              <div
                key={act.text}
                className={`group relative flex items-start gap-4 p-5 rounded-xl overflow-hidden transition-all ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
                style={{ background: '#FFFFFF', border: '1px solid #D6EEF8', transitionDuration: '550ms', transitionDelay: `${200 + i * 55}ms` }}
              >
                {/* Colored left accent on hover */}
                <div className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: '#4B9EC0' }} />

                {/* Number — editorial */}
                <span
                  className="flex-shrink-0"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '13px', fontWeight: 700, color: '#B8D8EA', letterSpacing: '0.5px', lineHeight: 1.8, minWidth: '24px' }}
                >
                  {act.num}
                </span>
                {/* Icon */}
                <div className="w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i className={`${act.icon} text-[16px]`} style={{ color: '#4B9EC0' }} />
                </div>
                {/* Text — BIG */}
                <span
                  style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 'clamp(15px, 1.2vw, 18px)', color: '#1A2B3B', lineHeight: 1.5, fontWeight: 450 }}
                >
                  {act.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Organic wave separator — cream → navy ── */}
      <div className="relative w-full" style={{ marginBottom: '-2px' }}>
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full block"
          style={{ height: '80px' }}
        >
          <path
            d="M0,0 L0,40 Q180,80 360,50 Q540,20 720,55 Q900,90 1080,45 Q1260,0 1440,35 L1440,80 L0,80 Z"
            fill="#162B3A"
          />
        </svg>
      </div>

      {/* ═══ Part 2: Optional activities ═══ */}
      <div
        className="w-full py-16 md:py-24 relative overflow-hidden"
        style={{ background: '#162B3A' }}
      >
        {/* Dot grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)', backgroundSize: '32px 32px', opacity: 0.28 }}
        />
        {/* Ambient icons */}
        <div className="absolute top-8 right-12 pointer-events-none hidden lg:block" style={{ opacity: 0.055 }}>
          <i className="ri-medal-line" style={{ fontSize: '150px', color: '#E8B840' }} />
        </div>
        <div className="absolute bottom-8 left-10 pointer-events-none hidden lg:block" style={{ opacity: 0.045 }}>
          <i className="ri-global-line" style={{ fontSize: '110px', color: '#5BBDE0' }} />
        </div>
        {/* Blue blob */}
        <div
          className="absolute pointer-events-none animate-float-a"
          style={{ width: '420px', height: '420px', top: '-100px', right: '-80px', background: 'radial-gradient(circle, rgba(75,158,192,0.22) 0%, transparent 70%)', filter: 'blur(44px)' }}
        />

        <div className="relative w-full px-4 sm:px-8 lg:px-16 max-w-[1300px] mx-auto">
          <div
            className={`mb-14 transition-all duration-700 ease-out delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <span
              className="inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[2.5px] mb-5"
              style={{ fontFamily: "'DM Sans', sans-serif", color: '#E8B840' }}
            >
              <span className="w-6 h-px inline-block" style={{ background: '#E8B840' }} />
              Opționale
            </span>
            <h3
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(28px, 3.4vw, 52px)', fontWeight: 600, color: '#FFFFFF', lineHeight: 1.08, maxWidth: '520px', marginBottom: '16px' }}
            >
              Activități opționale
            </h3>
            <p
              className="max-w-xl"
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 'clamp(15px, 1.3vw, 18px)', lineHeight: 1.85, color: 'rgba(255,255,255,0.60)', fontWeight: 300 }}
            >
              În funcție de grupa de vârstă, copiii pot participa la activități opționale care susțin dezvoltarea expresivă, motrică și lingvistică.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {OPTIONAL_ACTIVITIES.map((opt, i) => (
              <div
                key={opt.title}
                className={`group flex flex-col gap-6 p-8 rounded-2xl transition-all ease-out hover:-translate-y-1 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.09)',
                  borderTop: `3px solid ${opt.color}`,
                  transitionDuration: '600ms',
                  transitionDelay: `${350 + i * 80}ms`,
                }}
              >
                <div
                  className="w-14 h-14 flex items-center justify-center rounded-2xl"
                  style={{ background: opt.bg }}
                >
                  <i className={`${opt.icon} text-[24px]`} style={{ color: opt.color }} />
                </div>
                <div>
                  <h4
                    style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '26px', fontWeight: 600, color: '#FFFFFF', marginBottom: '10px', lineHeight: 1.15 }}
                  >
                    {opt.title}
                  </h4>
                  <p
                    style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.58)', lineHeight: 1.72, fontWeight: 300 }}
                  >
                    {opt.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p
            className={`mt-10 transition-all duration-700 ease-out delay-700 ${visible ? 'opacity-100' : 'opacity-0'}`}
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.32)', lineHeight: 1.6, fontWeight: 300, fontStyle: 'italic' }}
          >
            Aceste activități completează firesc programul educațional și oferă copiilor contexte noi de învățare și exprimare.
          </p>
        </div>
      </div>
    </section>
  );
}
