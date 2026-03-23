import { useState } from 'react';

const NAV_LINKS = [
  { label: 'Acasă', href: '#acasa' },
  { label: 'Despre grădiniță', href: '#despre' },
  { label: 'Program & activități', href: '#program' },
  { label: 'Galerie', href: '#galerie' },
  { label: 'Înscrieri', href: '#inscrieri' },
  { label: 'Contact', href: '#contact' },
];

type ModalType = 'gdpr' | 'privacy' | 'cookies' | 'terms' | null;

interface LegalModal { id: ModalType; label: string; title: string; content: string[]; }

const LEGAL_MODALS: LegalModal[] = [
  {
    id: 'gdpr', label: 'Politică GDPR', title: 'Politică GDPR',
    content: [
      'Grădinița Nr. 252 prelucrează datele personale colectate prin formularul de contact exclusiv în scopul răspunsului la solicitările primite. Datele nu sunt transmise terților și sunt stocate conform legislației GDPR (Regulamentul (UE) 2016/679).',
      'Prin completarea și trimiterea formularului, vă exprimați acordul pentru această prelucrare. Aveți dreptul de acces, rectificare, ștergere și opoziție la prelucrare. Pentru exercitarea acestor drepturi, ne puteți contacta la gradi252@yahoo.com sau la adresele din secțiunea Contact.',
    ],
  },
  {
    id: 'privacy', label: 'Politica de Confidențialitate', title: 'Politica de Confidențialitate',
    content: [
      'Grădinița Nr. 252 se angajează să protejeze datele personale ale utilizatorilor acestui website, în conformitate cu Regulamentul (UE) 2016/679 (GDPR) și legislația națională aplicabilă.',
      'Date colectate\nPrin formularul de contact, colectăm exclusiv: numele, adresa de email, numărul de telefon (opțional) și conținutul mesajului transmis.',
      'Scopul prelucrării\nDatele sunt utilizate exclusiv pentru a răspunde solicitărilor primite. Nu le utilizăm în scopuri de marketing, publicitate sau profilare.',
      'Baza legală\nPrelucrarea se realizează pe baza consimțământului dumneavoastră, exprimat explicit prin bifarea căsuței de acord din formularul de contact.',
      'Durata păstrării datelor\nDatele sunt păstrate exclusiv pe perioada necesară soluționării solicitării, după care sunt șterse.',
      'Transmiterea datelor\nDatele personale nu sunt transmise terților, cu excepția situațiilor prevăzute expres de lege.',
      'Drepturile dumneavoastră\nAveți dreptul de: acces, rectificare, ștergere, restricționarea prelucrării, portabilitate și opoziție. Contactați-ne la gradi252@yahoo.com.',
    ],
  },
  {
    id: 'cookies', label: 'Politica Cookies', title: 'Politica Cookies',
    content: [
      'Acest website utilizează un număr minim de cookie-uri esențiale, necesare pentru funcționarea corectă a paginii.',
      'Cookie-uri utilizate\nSite-ul folosește exclusiv cookie-uri funcționale / esențiale. Acestea nu colectează date cu caracter personal și nu permit urmărirea, profilarea sau identificarea utilizatorilor.',
      'Nu utilizăm\nNu utilizăm și nu instalăm cookie-uri de marketing, publicitate, urmărire comportamentală sau analiză a traficului.',
      'Gestionarea cookie-urilor\nPuteți dezactiva sau șterge cookie-urile din setările browserului dumneavoastră. Dezactivarea cookie-urilor esențiale poate afecta funcționarea normală a site-ului.',
    ],
  },
  {
    id: 'terms', label: 'Termeni și Condiții', title: 'Termeni și Condiții',
    content: [
      'Acest website este proprietatea Grădiniței Nr. 252 din București și are caracter exclusiv informațional.',
      'Utilizarea site-ului\nConținutul acestui website este destinat informării părinților și publicului interesat de activitatea Grădiniței Nr. 252. Reproducerea sau utilizarea comercială fără acordul scris al instituției este interzisă.',
      'Limitarea răspunderii\nGrădinița Nr. 252 nu poate fi răspunzătoare pentru decizii luate exclusiv pe baza informațiilor publicate. Pentru informații oficiale, contactați direct instituția.',
      'Activitate comercială\nAcest website nu realizează și nu intermediază tranzacții comerciale de nicio natură.',
    ],
  },
];

function LegalModal({ modal, onClose }: { modal: LegalModal; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ background: 'rgba(10,28,45,0.85)' }}
      onClick={onClose} role="dialog" aria-modal="true" aria-labelledby={`modal-title-${modal.id}`}>
      <div className="relative w-full rounded-lg flex flex-col" style={{ maxWidth: '560px', background: '#FAFAF6', border: '1px solid #D6EEF8', maxHeight: '82vh' }}
        onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-5 flex-shrink-0" style={{ borderBottom: '1px solid #D6EEF8' }}>
          <h3 id={`modal-title-${modal.id}`} style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '21px', fontWeight: 600, color: '#1A2B3B' }}>{modal.title}</h3>
          <button type="button" onClick={onClose} className="w-8 h-8 flex items-center justify-center cursor-pointer rounded-full flex-shrink-0"
            style={{ background: '#EBF5FB', border: '1px solid #A8D5E8' }} aria-label="Închide">
            <i className="ri-close-line text-sm" style={{ color: '#4B9EC0' }} />
          </button>
        </div>
        <div className="px-6 py-5 overflow-y-auto flex flex-col gap-4" style={{ flex: 1 }}>
          {modal.content.map((paragraph, i) => {
            const parts = paragraph.split('\n');
            return (
              <div key={i} className="flex flex-col gap-1">
                {parts.length > 1 && <strong style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', fontWeight: 600, color: '#1A2B3B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{parts[0]}</strong>}
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13.5px', lineHeight: 1.75, color: '#4E5D65', fontWeight: 300 }}>{parts.length > 1 ? parts[1] : parts[0]}</p>
              </div>
            );
          })}
        </div>
        <div className="px-6 py-4 flex-shrink-0" style={{ borderTop: '1px solid #D6EEF8' }}>
          <button type="button" onClick={onClose} className="cursor-pointer whitespace-nowrap px-6 py-2.5 rounded-md text-white transition-all duration-300"
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13.5px', fontWeight: 500, background: '#4B9EC0' }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = '#3A89AB'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = '#4B9EC0'; }}>
            Am înțeles
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Footer() {
  const [openModal, setOpenModal] = useState<ModalType>(null);
  const year = new Date().getFullYear();

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  const activeModal = LEGAL_MODALS.find((m) => m.id === openModal) ?? null;

  return (
    <>
      <footer style={{ background: '#0D2233', padding: '56px 0 0', fontFamily: "'DM Sans', sans-serif" }} role="contentinfo">
        <div className="w-full px-4 sm:px-8 lg:px-16 max-w-[1300px] mx-auto">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 pb-10" style={{ borderBottom: '1px solid rgba(75,158,192,0.15)' }}>

            {/* Logo + tagline */}
            <div className="flex flex-col gap-5">
              <a href="#acasa" onClick={(e) => handleAnchor(e, '#acasa')} className="flex items-center gap-3 cursor-pointer" aria-label="Grădinița Nr. 252">
                <div className="w-11 h-11 flex items-center justify-center flex-shrink-0">
                  <img src="/images/0a9c7e6285bb.webp" alt="Logo Grădinița Nr. 252" className="w-11 h-11 object-contain" loading="lazy" />
                </div>
                <div>
                  <span className="block text-white" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '17px', fontWeight: 600 }}>Grădinița Nr. 252</span>
                  <span className="block text-[10px] tracking-widest uppercase" style={{ color: '#4B9EC0' }}>București</span>
                </div>
              </a>
              <p style={{ fontSize: '13px', lineHeight: 1.72, color: 'rgba(255,255,255,0.55)', maxWidth: '250px' }}>
                Un mediu educațional cald, organizat și sigur, unde copiii cresc cu încredere.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <p className="uppercase tracking-widest mb-5" style={{ fontSize: '10.5px', color: 'rgba(75,158,192,0.7)' }}>Navigare</p>
              <ul className="flex flex-col gap-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} onClick={(e) => handleAnchor(e, link.href)} className="cursor-pointer transition-colors duration-200 hover:text-white" style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.62)' }}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <p className="uppercase tracking-widest mb-5" style={{ fontSize: '10.5px', color: 'rgba(75,158,192,0.7)' }}>Contact rapid</p>
              <ul className="flex flex-col gap-3">
                {[
                  { icon: 'ri-map-pin-2-line', text: 'Calea Dorobanților, nr. 60' },
                  { icon: 'ri-map-pin-2-line', text: 'Strada Venezuela, nr. 6-8' },
                  { icon: 'ri-phone-line', text: '021/230.22.96' },
                  { icon: 'ri-mail-line', text: 'gradi252@yahoo.com' },
                  { icon: 'ri-time-line', text: 'L–V, 08:00 – 18:00' },
                ].map((item) => (
                  <li key={item.text} className="flex items-start gap-2.5">
                    <div className="w-4 h-4 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <i className={`${item.icon} text-[12px]`} style={{ color: '#4B9EC0' }} />
                    </div>
                    <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.58)', lineHeight: 1.5 }}>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="py-5 flex flex-wrap items-center justify-between gap-y-3 gap-x-5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)' }}>&copy; Grădinița Nr. 252, {year}</span>
              {LEGAL_MODALS.map((m, i) => (
                <span key={m.id} className="flex items-center gap-3">
                  {i >= 0 && <span style={{ color: 'rgba(75,158,192,0.3)', fontSize: '10px' }}>·</span>}
                  <button type="button" onClick={() => setOpenModal(m.id)} className="cursor-pointer whitespace-nowrap transition-colors duration-200 hover:text-white/70"
                    style={{ fontSize: '11.5px', color: 'rgba(255,255,255,0.35)', background: 'none', border: 'none', padding: 0 }}>
                    {m.label}
                  </button>
                </span>
              ))}
            </div>
            <a href="https://websiteon.ro/" rel="nofollow noopener noreferrer" target="_blank"
              className="transition-colors duration-200 hover:text-white/60 whitespace-nowrap"
              style={{ fontSize: '11.5px', color: 'rgba(255,255,255,0.32)' }}>
              Website creat de WebsiteON
            </a>
          </div>
        </div>
      </footer>

      {activeModal && <LegalModal modal={activeModal} onClose={() => setOpenModal(null)} />}
    </>
  );
}
