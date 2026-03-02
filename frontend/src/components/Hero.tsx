export default function Hero() {
  const scrollToSection = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/assets/generated/hero-estate.dim_1920x1080.png')" }}
      />

      {/* Dark Overlay — 55% opacity */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Subtle gradient at bottom for smooth transition */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/30 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-10 text-center pt-20">
        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="h-px w-12 bg-silver/60" />
          <span className="font-montserrat text-xs font-medium text-silver tracking-[0.3em] uppercase">
            Elite Property Restoration
          </span>
          <div className="h-px w-12 bg-silver/60" />
        </div>

        {/* Headline */}
        <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold text-white leading-tight mb-8">
          Elite Expertise for Every Property,{' '}
          <span className="italic">From Historic Estates</span>{' '}
          to Modern Condos.
        </h1>

        {/* Sub-headline */}
        <p className="font-montserrat text-base md:text-lg text-white/80 leading-relaxed max-w-3xl mx-auto mb-4">
          We understand the trauma you are going through — a damaged property is more than a structural concern; it is a disruption to your life, your privacy, and your peace of mind. For over two decades, Salem Steamer has delivered discreet, precision-driven restoration and remediation services to the most discerning property owners in the greater Washington D.C. area.
        </p>
        <p className="font-montserrat text-base md:text-lg text-white/80 leading-relaxed max-w-3xl mx-auto mb-6">
          From water damage remediation in historic Georgetown townhomes to mold remediation in McLean estates, our IICRC-certified technicians bring white-glove professionalism and certified documentation to every engagement — protecting not just your property, but your legacy.
        </p>

        {/* Two Advocates Callout */}
        <p className="font-montserrat text-sm md:text-base text-silver font-semibold tracking-wide max-w-2xl mx-auto mb-12">
          Two key advocates at no cost to you — a licensed public adjuster and a certified lab analyst, both working exclusively in your interest.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => scrollToSection('#contact')}
            className="font-montserrat text-sm font-semibold tracking-widest uppercase px-10 py-4 bg-navy hover:bg-navy-dark text-white border border-navy hover:border-navy-dark transition-all duration-200 shadow-luxury min-w-[260px]"
          >
            Request a Private Consultation
          </button>
          <button
            onClick={() => scrollToSection('#services')}
            className="font-montserrat text-sm font-semibold tracking-widest uppercase px-10 py-4 bg-transparent hover:bg-white/10 text-white border border-white/50 hover:border-white transition-all duration-200 min-w-[220px]"
          >
            View Our Standards
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 flex justify-center">
          <div className="flex flex-col items-center gap-2 opacity-50">
            <span className="font-montserrat text-[10px] text-white tracking-[0.2em] uppercase">Scroll</span>
            <div className="w-px h-10 bg-white/40 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}
