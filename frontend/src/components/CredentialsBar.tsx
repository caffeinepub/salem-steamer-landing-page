const credentials = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.25C17.25 22.15 21 17.25 21 12V7L12 2z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
    label: 'IICRC Certified',
    sub: 'Institute of Inspection',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <rect x="4" y="3" width="16" height="18" rx="1" />
        <line x1="8" y1="8" x2="16" y2="8" />
        <line x1="8" y1="12" x2="16" y2="12" />
        <line x1="8" y1="16" x2="12" y2="16" />
        <polyline points="14 15 16 17 20 13" />
      </svg>
    ),
    label: 'Fully Licensed',
    sub: 'State & Federal',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M23 12a11.05 11.05 0 0 0-22 0zm-5 7a3 3 0 0 1-6 0v-7" />
        <line x1="12" y1="2" x2="12" y2="5" />
        <line x1="12" y1="19" x2="12" y2="22" />
      </svg>
    ),
    label: 'Fully Insured',
    sub: 'Comprehensive Coverage',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    label: '300+ Five-Star Reviews',
    sub: 'Verified Clients',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <rect x="3" y="4" width="18" height="18" rx="1" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <line x1="8" y1="14" x2="8" y2="14" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="12" y1="14" x2="12" y2="14" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="16" y1="14" x2="16" y2="14" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="8" y1="18" x2="8" y2="18" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="12" y1="18" x2="12" y2="18" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    label: 'Established 2003',
    sub: 'Over 20 Years of Excellence',
  },
];

export default function CredentialsBar() {
  return (
    <section className="bg-white border-y border-silver/30 py-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-4">
          {credentials.map((cred) => (
            <div
              key={cred.label}
              className="flex flex-col items-center text-center gap-2 group"
            >
              <div className="w-10 h-10 flex items-center justify-center border border-charcoal/15 group-hover:border-charcoal/40 transition-colors text-charcoal/60 group-hover:text-charcoal/80">
                {cred.icon}
              </div>
              <div>
                <p className="font-montserrat text-xs font-semibold text-charcoal tracking-wide uppercase leading-tight">
                  {cred.label}
                </p>
                <p className="font-montserrat text-[10px] text-charcoal/50 tracking-wide mt-0.5">
                  {cred.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
