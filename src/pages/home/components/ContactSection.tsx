import { useEffect, useRef, useState } from 'react';

const FORM_URL = 'https://readdy.ai/api/form/d6u22k9qcrg2vc5aq03g';
type FormState = 'idle' | 'sending' | 'success' | 'error';

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [formState, setFormState] = useState<FormState>('idle');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.06 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const gdpr = (form.querySelector('[name="gdpr"]') as HTMLInputElement)?.checked;
    if (!gdpr) {
      const err = form.querySelector('.gdpr-error') as HTMLElement;
      if (err) err.style.display = 'block';
      return;
    }
    setFormState('sending');
    try {
      const data = new URLSearchParams();
      data.append('name', (form.querySelector('[name="name"]') as HTMLInputElement)?.value ?? '');
      data.append('email', (form.querySelector('[name="email"]') as HTMLInputElement)?.value ?? '');
      data.append('telefon', (form.querySelector('[name="telefon"]') as HTMLInputElement)?.value ?? '');
      data.append('mesaj', (form.querySelector('[name="mesaj"]') as HTMLTextAreaElement)?.value ?? '');
      const res = await fetch(FORM_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: data.toString(),
      });
      if (res.ok) { setFormState('success'); form.reset(); }
      else setFormState('error');
    } catch { setFormState('error'); }
  };

  const inputStyle = {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: '14px',
    background: '#F4F9FC',
    border: '1px solid #B8D9EC',
    color: '#1A2B3B',
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="w-full py-20 md:py-28"
      style={{ background: '#FAFAF6' }}
      aria-labelledby="contact-title"
    >
      <div className="w-full px-4 sm:px-8 lg:px-16 max-w-[1300px] mx-auto">

        <div className={`mb-12 transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="block text-[11px] uppercase tracking-[2.5px] mb-4" style={{ fontFamily: "'DM Sans', sans-serif", color: '#4B9EC0' }}>
            Luați legătura cu noi
          </span>
          <h2 id="contact-title" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(28px, 3.5vw, 46px)', fontWeight: 600, color: '#1A2B3B', lineHeight: 1.15 }}>
            Contact
          </h2>
          <div className="mt-5 flex items-center gap-3">
            <div className="w-10 h-[2px]" style={{ background: '#4B9EC0' }} />
            <div className="w-2 h-[2px]" style={{ background: '#A8D5E8' }} />
          </div>
          <p className="mt-5 max-w-xl" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 'clamp(14px, 1.2vw, 15.5px)', lineHeight: 1.75, color: '#4E5D65', fontWeight: 300 }}>
            Pentru informații suplimentare, părinții ne pot contacta telefonic, prin email sau prin formularul de contact.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* Left: info + maps */}
          <div className={`flex flex-col gap-7 transition-all duration-700 ease-out delay-150 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="rounded-lg p-6 flex flex-col gap-4" style={{ background: '#FFFFFF', border: '1px solid #D6EEF8' }}>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '20px', fontWeight: 600, color: '#1A2B3B' }}>Date de contact</h3>
              {[
                { icon: 'ri-map-pin-2-line', text: 'Calea Dorobanților, nr. 60' },
                { icon: 'ri-map-pin-2-line', text: 'Strada Venezuela, nr. 6-8' },
                { icon: 'ri-phone-line', text: '021/230.22.96' },
                { icon: 'ri-mail-line', text: 'gradi252@yahoo.com' },
                { icon: 'ri-time-line', text: 'Luni – Vineri, 08:00 – 18:00' },
              ].map((item) => (
                <div key={item.text} className="flex items-start gap-3">
                  <div className="w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <i className={`${item.icon} text-[13px]`} style={{ color: '#4B9EC0' }} />
                  </div>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: '#1A2B3B', lineHeight: 1.5 }}>{item.text}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-[11px] uppercase tracking-widest" style={{ fontFamily: "'DM Sans', sans-serif", color: '#4B9EC0' }}>Calea Dorobanților, nr. 60</p>
              <div className="w-full rounded-lg overflow-hidden" style={{ height: '190px', border: '1px solid #D6EEF8' }}>
                <iframe title="Hartă Calea Dorobanților 60" src="https://maps.google.com/maps?q=Calea+Dorobantilor+60+Bucharest+Romania&output=embed&z=16" width="100%" height="190" style={{ border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-[11px] uppercase tracking-widest" style={{ fontFamily: "'DM Sans', sans-serif", color: '#4B9EC0' }}>Strada Venezuela, nr. 6-8</p>
              <div className="w-full rounded-lg overflow-hidden" style={{ height: '190px', border: '1px solid #D6EEF8' }}>
                <iframe title="Hartă Strada Venezuela 6-8" src="https://maps.google.com/maps?q=Strada+Venezuela+6-8+Bucharest+Romania&output=embed&z=16" width="100%" height="190" style={{ border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className={`transition-all duration-700 ease-out delay-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="rounded-lg p-6 sm:p-8" style={{ background: '#FFFFFF', border: '1px solid #D6EEF8' }}>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '22px', fontWeight: 600, color: '#1A2B3B', marginBottom: '22px' }}>Trimite un mesaj</h3>

              {formState === 'success' ? (
                <div className="rounded-lg p-6 text-center flex flex-col items-center gap-3" style={{ background: '#EBF5FB', border: '1px solid #A8D5E8' }}>
                  <div className="w-12 h-12 flex items-center justify-center rounded-full" style={{ background: '#D6EEF8' }}>
                    <i className="ri-check-line text-2xl" style={{ color: '#3A89AB' }} />
                  </div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '15px', color: '#1A2B3B', lineHeight: 1.6 }}>
                    Mesajul a fost trimis cu succes. Vă vom contacta în cel mai scurt timp.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} data-readdy-form id="contact-form-252" className="flex flex-col gap-4" noValidate>
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} />

                  {[
                    { id: 'c-name', name: 'name', label: 'Nume', type: 'text', required: true, placeholder: 'Numele dumneavoastră' },
                    { id: 'c-email', name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'adresa@email.ro' },
                    { id: 'c-phone', name: 'telefon', label: 'Telefon', type: 'tel', required: false, placeholder: '07xx xxx xxx' },
                  ].map((field) => (
                    <div key={field.id} className="flex flex-col gap-1.5">
                      <label htmlFor={field.id} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: '#2A3C47', fontWeight: 500 }}>
                        {field.label} {field.required && <span style={{ color: '#4B9EC0' }}>*</span>}
                      </label>
                      <input id={field.id} type={field.type} name={field.name} required={field.required} placeholder={field.placeholder}
                        className="w-full rounded-md px-4 py-3 outline-none transition-colors duration-200"
                        style={inputStyle} />
                    </div>
                  ))}

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="c-mesaj" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: '#2A3C47', fontWeight: 500 }}>
                      Mesaj <span style={{ color: '#4B9EC0' }}>*</span>
                    </label>
                    <textarea id="c-mesaj" name="mesaj" required rows={5} maxLength={500} placeholder="Scrieți mesajul dumneavoastră..."
                      className="w-full rounded-md px-4 py-3 outline-none transition-colors duration-200 resize-none"
                      style={inputStyle} />
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: '#8BBBD4' }}>Maximum 500 de caractere</span>
                  </div>

                  <div className="flex flex-col gap-1">
                    <div className="flex items-start gap-3">
                      <input type="checkbox" id="gdpr" name="gdpr" className="mt-1 cursor-pointer flex-shrink-0" style={{ accentColor: '#4B9EC0' }} required />
                      <label htmlFor="gdpr" className="cursor-pointer" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12.5px', color: '#4E5D65', lineHeight: 1.5 }}>
                        Sunt de acord cu prelucrarea datelor personale în scopul răspunsului la această solicitare, conform politicii GDPR. <span style={{ color: '#4B9EC0' }}>*</span>
                      </label>
                    </div>
                    <p className="gdpr-error ml-7" style={{ display: 'none', fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: '#B05050' }}>
                      Este necesar acordul pentru prelucrarea datelor.
                    </p>
                  </div>

                  {formState === 'error' && (
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: '#B05050', lineHeight: 1.5 }}>
                      A apărut o eroare. Vă rugăm să încercați din nou sau să ne contactați telefonic.
                    </p>
                  )}

                  <button type="submit" disabled={formState === 'sending'}
                    className="cursor-pointer whitespace-nowrap w-full py-4 rounded-md text-white font-medium transition-all duration-300 mt-1"
                    style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14.5px', fontWeight: 500, background: formState === 'sending' ? '#8BBBD4' : '#4B9EC0', letterSpacing: '0.2px' }}
                    onMouseEnter={(e) => { if (formState !== 'sending') (e.currentTarget as HTMLButtonElement).style.background = '#3A89AB'; }}
                    onMouseLeave={(e) => { if (formState !== 'sending') (e.currentTarget as HTMLButtonElement).style.background = '#4B9EC0'; }}
                  >
                    {formState === 'sending' ? 'Se trimite...' : 'Trimite mesajul'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
