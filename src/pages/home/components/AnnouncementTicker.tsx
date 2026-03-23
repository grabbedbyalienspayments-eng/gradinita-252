const TICKER_ITEMS = [
  { icon: 'ri-building-line', text: 'Grădinița Nr. 252' },
  { icon: 'ri-map-pin-2-line', text: 'Calea Dorobanților nr. 60' },
  { icon: 'ri-map-pin-2-line', text: 'Strada Venezuela nr. 6-8' },
  { icon: 'ri-time-line', text: 'Program 08:00 – 18:00' },
  { icon: 'ri-calendar-line', text: 'Luni – Vineri' },
  { icon: 'ri-book-open-line', text: 'Activități educative zilnice' },
  { icon: 'ri-palette-line', text: 'Centre de activitate' },
  { icon: 'ri-global-line', text: 'Limbă engleză opțional' },
  { icon: 'ri-medal-line', text: 'Gimnastică & dans modern' },
  { icon: 'ri-shield-check-line', text: 'Mediu sigur și supravegheat' },
];

export default function AnnouncementTicker() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      className="w-full overflow-hidden relative"
      style={{ background: '#162B3A', borderTop: '1px solid rgba(75,158,192,0.15)', borderBottom: '1px solid rgba(75,158,192,0.15)' }}
      aria-hidden="true"
    >
      {/* Left fade */}
      <div
        className="absolute left-0 top-0 bottom-0 z-10 pointer-events-none"
        style={{ width: '80px', background: 'linear-gradient(to right, #162B3A, transparent)' }}
      />
      {/* Right fade */}
      <div
        className="absolute right-0 top-0 bottom-0 z-10 pointer-events-none"
        style={{ width: '80px', background: 'linear-gradient(to left, #162B3A, transparent)' }}
      />

      <div className="flex animate-marquee py-3" style={{ width: 'max-content' }}>
        {doubled.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-2.5 px-7 flex-shrink-0"
          >
            <div className="w-4 h-4 flex items-center justify-center flex-shrink-0">
              <i className={`${item.icon} text-[12px]`} style={{ color: '#4B9EC0' }} />
            </div>
            <span
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '12px',
                color: 'rgba(255,255,255,0.62)',
                letterSpacing: '0.5px',
                whiteSpace: 'nowrap',
              }}
            >
              {item.text}
            </span>
            <span className="ml-7 opacity-20" style={{ color: '#4B9EC0', fontSize: '8px' }}>◆</span>
          </div>
        ))}
      </div>
    </div>
  );
}
