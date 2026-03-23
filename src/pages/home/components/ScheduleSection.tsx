import { useEffect, useRef, useState } from 'react';

const SCHEDULE = [
  {
    time: '08:00 – 08:30',
    description: 'Primirea copiilor, jocuri și activități alese, activități de dezvoltare personală',
    icon: 'ri-sun-line',
    category: 'dimineata',
  },
  {
    time: '08:45 – 09:15',
    description: 'Servirea micului dejun',
    icon: 'ri-cup-line',
    category: 'dimineata',
  },
  {
    time: '09:15 – 11:00',
    description: 'Întâlnirea de dimineață, activități pe domenii experiențiale, activități în centre de activitate',
    icon: 'ri-book-open-line',
    category: 'dimineata',
  },
  {
    time: '11:00 – 12:00',
    description: 'Jocuri și activități alese, jocuri de mișcare / distractive, activități opționale',
    icon: 'ri-run-line',
    category: 'dimineata',
  },
  {
    time: '12:00 – 13:00',
    description: 'Servirea prânzului',
    icon: 'ri-restaurant-line',
    category: 'dupa-amiaza',
  },
  {
    time: '13:00 – 16:00',
    description: 'Program de relaxare / somn',
    icon: 'ri-moon-line',
    category: 'dupa-amiaza',
  },
  {
    time: '16:00 – 16:30',
    description: 'Servirea gustării',
    icon: 'ri-apple-line',
    category: 'dupa-amiaza',
  },
  {
    time: '16:30 – 17:30',
    description: 'Activități de dezvoltare personală, jocuri și activități alese, activități în centrele de activitate',
    icon: 'ri-puzzle-line',
    category: 'dupa-amiaza',
  },
];

const SCROLL_PER_ITEM = 220;
const N = SCHEDULE.length;

/* ─── Mobile card component ─── */
function MobileCard({
  item,
  index,
  visible,
}: {
  item: typeof SCHEDULE[0];
  index: number;
  visible: boolean;
}) {
  const isMorning = item.category === 'dimineata';
  const accent = isMorning ? '#4B9EC0' : '#5B8C75';
  const bg = isMorning ? '#EBF5FB' : '#EFF7F3';
  const border = isMorning ? '#D6EEF8' : '#C9DDD5';

  return (
    <div
      className={`flex items-start gap-4 p-4 rounded-lg transition-all ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      }`}
      style={{
        background: '#FFFFFF',
        border: `1px solid ${border}`,
        borderLeft: `3px solid ${accent}`,
        transitionDuration: '550ms',
        transitionDelay: `${150 + index * 70}ms`,
      }}
    >
      <div className="w-9 h-9 flex items-center justify-center rounded flex-shrink-0" style={{ background: bg }}>
        <i className={`${item.icon} text-[16px]`} style={{ color: accent }} />
      </div>
      <div className="flex-1 min-w-0">
        <span
          className="inline-block mb-1"
          style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '15px', fontWeight: 600, color: accent }}
        >
          {item.time}
        </span>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', fontWeight: 300, color: '#3A4C57', lineHeight: 1.58 }}>
          {item.description}
        </p>
      </div>
    </div>
  );
}

/* ─── Main export ─── */
export default function ScheduleSection() {
  const outerRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLElement>(null);

  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileVisible, setMobileVisible] = useState(false);

  /* Resize listener */
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  /* Pinned scroll logic — desktop only */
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
        const idx = Math.min(N - 1, Math.floor(prog * N));
        setActiveIndex(idx);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [isMobile]);

  /* Mobile intersection observer */
  useEffect(() => {
    if (!isMobile) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setMobileVisible(true); },
      { threshold: 0.05 }
    );
    if (mobileRef.current) observer.observe(mobileRef.current);
    return () => observer.disconnect();
  }, [isMobile]);

  const morning = SCHEDULE.filter((s) => s.category === 'dimineata');
  const afternoon = SCHEDULE.filter((s) => s.category === 'dupa-amiaza');

  /* ── MOBILE LAYOUT ── */
  if (isMobile) {
    return (
      <section
        id="program"
        ref={mobileRef}
        className="w-full py-16"
        style={{ background: '#F4F9FC' }}
        aria-labelledby="program-title-m"
      >
        <div className="w-full px-4 sm:px-8 max-w-[1300px] mx-auto">
          <span className="block text-[10.5px] uppercase tracking-[2.5px] mb-4" style={{ fontFamily: "'DM Sans', sans-serif", color: '#4B9EC0' }}>
            Organizare zilnică
          </span>
          <h2 id="program-title-m" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(26px,6vw,38px)', fontWeight: 600, color: '#1A2B3B', lineHeight: 1.15, marginBottom: '12px' }}>
            Program &amp; activități
          </h2>
          <p className="mb-10" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: '#4E5D65', lineHeight: 1.78, fontWeight: 300 }}>
            Programul zilnic este conceput pentru a asigura echilibrul între învățare, joacă, relaxare și mișcare, într-o organizare clară și potrivită vârstei copiilor.
          </p>

          <div className="mb-5 flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full" style={{ background: '#4B9EC0' }}>
              <i className="ri-sun-line text-[12px] text-white" />
              <span className="text-[11px] uppercase tracking-[2px] text-white font-medium" style={{ fontFamily: "'DM Sans', sans-serif" }}>Dimineața</span>
            </div>
            <div className="flex-1 h-px" style={{ background: '#C8E4F2' }} />
          </div>
          <div className="flex flex-col gap-2.5 mb-8">
            {morning.map((item, i) => <MobileCard key={item.time} item={item} index={i} visible={mobileVisible} />)}
          </div>

          <div className="mb-5 flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full" style={{ background: '#5B8C75' }}>
              <i className="ri-moon-line text-[12px] text-white" />
              <span className="text-[11px] uppercase tracking-[2px] text-white font-medium" style={{ fontFamily: "'DM Sans', sans-serif" }}>După-amiaza</span>
            </div>
            <div className="flex-1 h-px" style={{ background: '#C2D9CE' }} />
          </div>
          <div className="flex flex-col gap-2.5">
            {afternoon.map((item, i) => <MobileCard key={item.time} item={item} index={morning.length + i} visible={mobileVisible} />)}
          </div>
        </div>
      </section>
    );
  }

  /* ── DESKTOP PINNED LAYOUT ── */
  const outerHeight = `calc(100vh + ${N * SCROLL_PER_ITEM}px)`;

  return (
    <div id="program" ref={outerRef} style={{ height: outerHeight }}>
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflow: 'hidden',
          background: '#F4F9FC',
          display: 'flex',
          flexDirection: 'column',
        }}
        aria-labelledby="program-title-d"
      >
        {/* Dot grid background */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(circle, rgba(75,158,192,0.18) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
            opacity: 0.5,
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse at center, transparent 35%, #F4F9FC 90%)',
            pointerEvents: 'none',
          }}
        />

        {/* Main 2-column layout */}
        <div
          style={{
            flex: 1,
            display: 'grid',
            gridTemplateColumns: '300px 1fr',
            position: 'relative',
            zIndex: 1,
          }}
        >
          {/* ── LEFT PANEL ── */}
          <div
            style={{
              borderRight: '1px solid rgba(75,158,192,0.14)',
              padding: '52px 36px 36px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 0,
            }}
          >
            {/* Header */}
            <div>
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: '10.5px',
                  color: '#4B9EC0',
                  textTransform: 'uppercase',
                  letterSpacing: '2.5px',
                  fontFamily: "'DM Sans', sans-serif",
                  marginBottom: '16px',
                }}
              >
                <span style={{ display: 'inline-block', width: 24, height: 1, background: '#4B9EC0' }} />
                Organizare zilnică
              </span>
              <h2
                id="program-title-d"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '34px',
                  fontWeight: 600,
                  color: '#1A2B3B',
                  lineHeight: 1.1,
                  marginBottom: '16px',
                }}
              >
                Program &amp; activități
              </h2>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '13px',
                  color: '#4E5D65',
                  lineHeight: 1.75,
                  fontWeight: 300,
                }}
              >
                Programul zilnic este conceput pentru a asigura echilibrul între învățare, joacă, relaxare și mișcare, într-o organizare clară și potrivită vârstei copiilor.
              </p>
            </div>

            {/* Progress indicators */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {SCHEDULE.map((item, i) => {
                const isActive = i === activeIndex;
                const isPast = i < activeIndex;
                return (
                  <div
                    key={item.time}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      opacity: isActive ? 1 : isPast ? 0.52 : 0.25,
                      transition: 'opacity 0.4s ease',
                    }}
                  >
                    <div
                      style={{
                        height: '6px',
                        borderRadius: '3px',
                        background: isActive ? '#4B9EC0' : isPast ? '#A8D5E8' : '#D6EEF8',
                        width: isActive ? '32px' : '8px',
                        flexShrink: 0,
                        transition: 'width 0.4s ease, background 0.3s ease',
                      }}
                    />
                    <span
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: '11px',
                        color: isActive ? '#4B9EC0' : '#7A9BAA',
                        fontWeight: isActive ? 500 : 300,
                        overflow: 'hidden',
                        whiteSpace: 'nowrap',
                        maxWidth: isActive ? '160px' : '0px',
                        opacity: isActive ? 1 : 0,
                        transition: 'max-width 0.4s ease, opacity 0.3s ease',
                      }}
                    >
                      {item.time}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Day progress bar */}
            <div>
              <div
                style={{
                  height: '3px',
                  background: '#D6EEF8',
                  borderRadius: '2px',
                  overflow: 'hidden',
                  marginBottom: '6px',
                }}
              >
                <div
                  style={{
                    width: `${((activeIndex + 1) / N) * 100}%`,
                    height: '100%',
                    background: 'linear-gradient(to right, #4B9EC0, #5B8C75)',
                    transition: 'width 0.5s ease',
                  }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '10px', color: '#4B9EC0' }}>08:00</span>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '10px', color: '#5B8C75' }}>18:00</span>
              </div>
            </div>
          </div>

          {/* ── RIGHT PANEL — animated item cards ── */}
          <div style={{ position: 'relative', overflow: 'hidden' }}>
            {SCHEDULE.map((item, i) => {
              const isActive = i === activeIndex;
              const isMorn = item.category === 'dimineata';
              const accent = isMorn ? '#4B9EC0' : '#5B8C75';
              const pillBg = isMorn ? '#EBF5FB' : '#EFF7F3';
              const pillBorder = isMorn ? '#A8D5E8' : '#C2D9CE';

              return (
                <div
                  key={item.time}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'flex-start',
                    padding: '60px 72px',
                    opacity: isActive ? 1 : 0,
                    transform: isActive
                      ? 'translateY(0px)'
                      : i < activeIndex
                      ? 'translateY(-28px)'
                      : 'translateY(28px)',
                    transition: 'opacity 0.55s ease, transform 0.55s ease',
                    pointerEvents: 'none',
                    willChange: 'transform, opacity',
                  }}
                >
                  {/* Category pill */}
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '5px 14px',
                      borderRadius: '999px',
                      background: pillBg,
                      border: `1px solid ${pillBorder}`,
                      marginBottom: '24px',
                    }}
                  >
                    <i className={`${item.icon} text-[13px]`} style={{ color: accent }} />
                    <span
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: '11px',
                        color: accent,
                        fontWeight: 500,
                        textTransform: 'uppercase',
                        letterSpacing: '1.5px',
                      }}
                    >
                      {isMorn ? 'Dimineața' : 'După-amiaza'}
                    </span>
                  </div>

                  {/* Large time display */}
                  <div
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: 'clamp(52px, 5.8vw, 92px)',
                      fontWeight: 300,
                      color: '#1A2B3B',
                      lineHeight: 1,
                      letterSpacing: '-0.02em',
                      marginBottom: '28px',
                    }}
                  >
                    {item.time}
                  </div>

                  {/* Description */}
                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 'clamp(15px, 1.5vw, 19px)',
                      color: '#3A4C57',
                      lineHeight: 1.75,
                      fontWeight: 300,
                      maxWidth: '560px',
                    }}
                  >
                    {item.description}
                  </p>

                  {/* Background decorative icon */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      bottom: '40px',
                      right: '56px',
                      fontSize: '160px',
                      color: accent,
                      opacity: 0.045,
                      lineHeight: 1,
                      pointerEvents: 'none',
                    }}
                  >
                    <i className={item.icon} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom progress bar */}
        <div
          style={{
            height: '4px',
            background: 'rgba(75,158,192,0.12)',
            position: 'relative',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: `${((activeIndex + 1) / N) * 100}%`,
              background: 'linear-gradient(to right, #4B9EC0, #5B8C75)',
              transition: 'width 0.5s ease',
            }}
          />
        </div>
      </div>
    </div>
  );
}
