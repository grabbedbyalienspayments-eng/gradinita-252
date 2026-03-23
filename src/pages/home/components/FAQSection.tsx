import { useEffect, useRef, useState } from 'react';

const FAQ_ITEMS = [
  { q: 'Unde se află grădinița?', a: 'Grădinița Nr. 252 funcționează în două locații: Calea Dorobanților, nr. 60 și Strada Venezuela, nr. 6-8.' },
  { q: 'Care este programul grădiniței?', a: 'Programul grădiniței este 08:00 – 18:00.' },
  { q: 'Ce tipuri de activități au copiii?', a: 'Programul copiilor include activități educaționale, jocuri și activități alese, activități în centre de activitate, jocuri de mișcare, activități opționale și experiențe extracurriculare.' },
  { q: 'Ce activități opționale sunt disponibile?', a: 'În funcție de grupa de vârstă, copiii pot participa la activități precum limba engleză, dans modern, activități sportive și gimnastică.' },
  { q: 'Unde găsesc informațiile despre înscriere?', a: 'Secțiunea de înscrieri reunește informațiile esențiale despre locuri disponibile, documente necesare și procedura de înscriere.' },
  { q: 'Cum pot lua legătura cu grădinița?', a: 'Părinții ne pot contacta telefonic, prin email sau prin formularul de contact de pe site.' },
];

function AccordionItem({ item, index, isOpen, onToggle, visible }: {
  item: typeof FAQ_ITEMS[0]; index: number; isOpen: boolean; onToggle: () => void; visible: boolean;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) setHeight(isOpen ? contentRef.current.scrollHeight : 0);
  }, [isOpen]);

  return (
    <div
      className={`transition-all ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
      style={{ transitionDuration: '550ms', transitionDelay: `${100 + index * 65}ms`, borderBottom: '1px solid #D6EEF8' }}
    >
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-5 py-7 text-left cursor-pointer group"
        aria-expanded={isOpen}
      >
        <span
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(20px, 1.8vw, 24px)',
            fontWeight: 600,
            color: isOpen ? '#4B9EC0' : '#1A2B3B',
            lineHeight: 1.28,
            transition: 'color 0.25s',
          }}
        >
          {item.q}
        </span>
        <span
          className="flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-full transition-all duration-300"
          style={{ background: isOpen ? '#EBF5FB' : 'transparent', border: `1.5px solid ${isOpen ? '#A8D5E8' : '#D6EEF8'}` }}
        >
          <i
            className={`ri-${isOpen ? 'subtract' : 'add'}-line text-[15px]`}
            style={{ color: isOpen ? '#4B9EC0' : '#7AAFC4' }}
          />
        </span>
      </button>
      <div style={{ maxHeight: `${height}px`, overflow: 'hidden', transition: 'max-height 0.38s cubic-bezier(0.4,0,0.2,1)' }}>
        <div ref={contentRef}>
          <p
            className="pb-7"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 'clamp(15px, 1.3vw, 17px)',
              lineHeight: 1.82,
              color: '#4E5D65',
              fontWeight: 300,
              maxWidth: '680px',
            }}
          >
            {item.a}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.06 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full py-24 md:py-32"
      style={{ background: '#FFFFFF' }}
      aria-labelledby="faq-title"
    >
      <div className="w-full px-4 sm:px-8 lg:px-16 max-w-[1300px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.7fr] gap-12 lg:gap-24 items-start">

          {/* LEFT — sticky header */}
          <div
            className={`lg:sticky lg:top-28 transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <span
              className="block text-[11px] uppercase tracking-[2.5px] mb-5"
              style={{ fontFamily: "'DM Sans', sans-serif", color: '#4B9EC0' }}
            >
              Informații utile
            </span>
            <h2
              id="faq-title"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(32px, 3.5vw, 52px)',
                fontWeight: 600,
                color: '#1A2B3B',
                lineHeight: 1.12,
                maxWidth: '320px',
              }}
            >
              Întrebări frecvente
            </h2>
            <div className="mt-6 flex items-center gap-3 mb-8">
              <div className="w-10 h-[2px]" style={{ background: '#4B9EC0' }} />
              <div className="w-2 h-[2px]" style={{ background: '#A8D5E8' }} />
            </div>
            <p
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', lineHeight: 1.78, color: '#7AAFC4', fontWeight: 300 }}
            >
              Răspunsuri la cele mai comune întrebări ale părinților.
            </p>

            {/* Decorative element */}
            <div
              className="mt-10 p-6 rounded-2xl hidden lg:block"
              style={{ background: '#F2F7FA', border: '1px solid #D6EEF8' }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 flex items-center justify-center rounded-xl" style={{ background: '#EBF5FB' }}>
                  <i className="ri-phone-line text-[15px]" style={{ color: '#4B9EC0' }} />
                </div>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: '#4B9EC0', fontWeight: 600 }}>
                  Mai ai întrebări?
                </span>
              </div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '15px', color: '#5A6B70', lineHeight: 1.72, fontWeight: 300 }}>
                Secretariatul grădiniței este disponibil pentru orice nelămurire, la telefon sau prin email.
              </p>
            </div>
          </div>

          {/* RIGHT — accordion */}
          <div
            className={`transition-all duration-700 ease-out delay-100 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ borderTop: '1px solid #D6EEF8' }}
          >
            {FAQ_ITEMS.map((item, i) => (
              <AccordionItem
                key={item.q}
                item={item}
                index={i}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                visible={visible}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
