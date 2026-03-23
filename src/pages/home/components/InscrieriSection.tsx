import { useEffect, useRef, useState } from 'react';

const INFO_BLOCKS = [
  {
    icon: 'ri-door-open-line',
    number: '01',
    title: 'Locuri disponibile',
    text: 'Informațiile despre locurile disponibile sunt actualizate anual, conform calendarului oficial al Ministerului Educației. Vă rugăm să contactați secretariatul grădiniței pentru situația curentă.',
    accent: '#4B9EC0',
  },
  {
    icon: 'ri-file-list-3-line',
    number: '02',
    title: 'Documente necesare',
    text: 'Lista completă a documentelor necesare înscrierii poate fi solicitată la secretariatul grădiniței, telefonic sau prin email. Documentele urmează procedura oficială în vigoare.',
    accent: '#7CBEA0',
  },
  {
    icon: 'ri-list-ordered',
    number: '03',
    title: 'Procedura de înscriere',
    text: 'Înscrierea se desfășoară conform calendarului și procedurii oficiale stabilite anual. Pentru informații actualizate privind pașii de urmat, contactați direct grădinița.',
    accent: '#E8B840',
  },
];

export default function InscrieriSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.06 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="inscrieri"
      ref={sectionRef}
      className="w-full relative overflow-hidden"
      style={{ background: '#F2F7FA' }}
      aria-labelledby="inscrieri-title"
    >
      {/* Large decorative "252" watermark */}
      <div
        className="absolute right-0 top-0 pointer-events-none select-none hidden lg:block"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '340px',
          fontWeight: 700,
          color: 'rgba(75,158,192,0.055)',
          lineHeight: 1,
          right: '-20px',
          top: '-30px',
          letterSpacing: '-0.04em',
        }}
      >
        252
      </div>

      {/* Dot pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle, rgba(75,158,192,0.12) 1px, transparent 1px)', backgroundSize: '36px 36px', opacity: 0.45 }}
      />

      {/* Warm glow */}
      <div
        className="absolute top-0 left-0 pointer-events-none"
        style={{ width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(75,158,192,0.08) 0%, transparent 70%)', filter: 'blur(60px)' }}
      />

      <div className="relative w-full px-4 sm:px-8 lg:px-16 max-w-[1300px] mx-auto pt-24 pb-28">

        {/* ── Header ── */}
        <div
          className={`mb-16 transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <span
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[2.5px] mb-5"
            style={{ fontFamily: "'DM Sans', sans-serif", color: '#4B9EC0' }}
          >
            <span className="w-6 h-px" style={{ background: '#4B9EC0' }} />
            Admitere
          </span>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-20 items-end">
            <h2
              id="inscrieri-title"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(38px, 5vw, 68px)',
                fontWeight: 600,
                color: '#1A2B3B',
                lineHeight: 1.04,
              }}
            >
              Înscrieri
            </h2>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 'clamp(16px, 1.4vw, 19px)',
                lineHeight: 1.85,
                color: '#4E5D65',
                fontWeight: 300,
                paddingBottom: '4px',
              }}
            >
              Informațiile privind înscrierea sunt organizate conform calendarului și procedurilor oficiale. Părinții pot găsi rapid informațiile necesare despre locuri disponibile, documente și pașii de urmat.
            </p>
          </div>

          <div className="mt-7 flex items-center gap-3">
            <div className="w-12 h-[2px]" style={{ background: '#4B9EC0' }} />
            <div className="w-3 h-[2px]" style={{ background: '#A8D5E8' }} />
          </div>
        </div>

        {/* ── Three info blocks ── */}
        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-6 mb-14 transition-all duration-700 ease-out delay-150 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          {INFO_BLOCKS.map((block, i) => (
            <div
              key={block.number}
              className={`relative flex flex-col p-9 rounded-2xl transition-all ease-out hover:-translate-y-1 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              style={{
                background: '#FFFFFF',
                border: '1px solid #D6EEF8',
                borderTop: `3px solid ${block.accent}`,
                transitionDuration: '600ms',
                transitionDelay: `${200 + i * 100}ms`,
              }}
            >
              {/* Big decorative number */}
              <span
                className="absolute top-6 right-7"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '52px', fontWeight: 700, color: 'rgba(75,158,192,0.08)', lineHeight: 1 }}
              >
                {block.number}
              </span>

              <div
                className="w-14 h-14 flex items-center justify-center rounded-2xl flex-shrink-0 mb-6"
                style={{ background: `${block.accent}18` }}
              >
                <i className={`${block.icon} text-[24px]`} style={{ color: block.accent }} />
              </div>

              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '26px',
                  fontWeight: 600,
                  color: '#1A2B3B',
                  lineHeight: 1.2,
                  marginBottom: '14px',
                  paddingRight: '16px',
                }}
              >
                {block.title}
              </h3>

              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '16px',
                  lineHeight: 1.82,
                  color: '#5A6B70',
                  fontWeight: 300,
                  flex: 1,
                }}
              >
                {block.text}
              </p>
            </div>
          ))}
        </div>

        {/* ── Contact band ── */}
        <div
          className={`transition-all duration-700 ease-out delay-400 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          <div
            className="relative overflow-hidden flex flex-col lg:flex-row items-start lg:items-center gap-8 p-9 rounded-2xl mb-8"
            style={{ background: '#162B3A' }}
          >
            {/* Dot pattern inside */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)', backgroundSize: '28px 28px', opacity: 0.5 }}
            />
            {/* Glow */}
            <div className="absolute right-0 top-0 pointer-events-none" style={{ width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(75,158,192,0.2) 0%, transparent 70%)', filter: 'blur(40px)' }} />

            <div className="relative flex-1">
              <p
                className="mb-5"
                style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: '#E8B840', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 600 }}
              >
                Contactați secretariatul direct
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 rounded-xl" style={{ background: 'rgba(75,158,192,0.2)' }}>
                    <i className="ri-phone-line text-[16px]" style={{ color: '#5BBDE0' }} />
                  </div>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '19px', color: '#FFFFFF', fontWeight: 600 }}>
                    021/230.22.96
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 rounded-xl" style={{ background: 'rgba(75,158,192,0.2)' }}>
                    <i className="ri-mail-line text-[16px]" style={{ color: '#5BBDE0' }} />
                  </div>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '19px', color: '#FFFFFF', fontWeight: 600 }}>
                    gradi252@yahoo.com
                  </span>
                </div>
              </div>
            </div>

            <div className="relative hidden lg:block w-px self-stretch" style={{ background: 'rgba(255,255,255,0.12)' }} />

            <p
              className="relative flex-1 lg:max-w-xs"
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '17px', color: 'rgba(255,255,255,0.58)', lineHeight: 1.78, fontWeight: 300 }}
            >
              Secretariatul grădiniței vă poate oferi informații actualizate privind locurile disponibile, documentele necesare și calendarul înscrierii.
            </p>
          </div>

          <button
            onClick={scrollToContact}
            className="cursor-pointer whitespace-nowrap px-12 py-5 rounded-xl text-white font-medium transition-all duration-300"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '17px',
              fontWeight: 500,
              background: '#4B9EC0',
              letterSpacing: '0.2px',
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = '#3A89AB'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = '#4B9EC0'; }}
          >
            Trimite un mesaj
          </button>
        </div>
      </div>
    </section>
  );
}
