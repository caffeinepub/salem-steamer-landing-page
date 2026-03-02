export default function DiscretionLegacy() {
  return (
    <section id="discretion" className="bg-white py-24 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch">
          {/* Text Column */}
          <div className="bg-navy p-12 lg:p-16 flex flex-col justify-center">
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px w-8 bg-silver/50" />
              <span className="font-montserrat text-xs font-medium text-silver/70 tracking-[0.3em] uppercase">
                Discretion & Legacy
              </span>
            </div>

            <h2 className="font-playfair text-3xl md:text-4xl font-semibold text-white mb-8 leading-snug">
              The Invisible Standard of Excellence.
            </h2>

            <p className="font-montserrat text-sm text-white/70 leading-relaxed mb-6">
              For high-profile clients, executives, and families of distinction, the presence of a restoration crew can raise unwanted questions. We understand that privacy is not a preference — it is a requirement.
            </p>

            <p className="font-montserrat text-sm text-white/70 leading-relaxed mb-10">
              Our teams arrive in unmarked vehicles, operate within agreed-upon time windows, and communicate exclusively through designated channels. No signage. No uniforms with visible branding. No social media documentation. Your property, your privacy.
            </p>

            {/* Quote */}
            <blockquote className="border-l-2 border-silver/40 pl-6 mb-10">
              <p className="font-playfair text-lg md:text-xl italic text-white/90 leading-relaxed mb-4">
                "Salem Steamer can operate with the discretion of a private trust — our clients' affairs remain their own, and our work speaks only through results."
              </p>
              <cite className="font-montserrat text-xs text-silver tracking-[0.2em] uppercase not-italic">
                — Ahmed Salem, Founder
              </cite>
            </blockquote>

            {/* Discretion Premium Call-Out Box */}
            <div className="border border-silver/60 p-6 relative">
              {/* Corner accent */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-silver" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-silver" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-silver" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-silver" />
              <div className="flex items-start gap-3">
                <div className="w-px h-full min-h-[2.5rem] bg-silver/50 flex-shrink-0 self-stretch" />
                <div>
                  <p className="font-montserrat text-sm font-bold text-white tracking-widest uppercase mb-1">
                    Ask About Our Discretion Premium.
                  </p>
                  <p className="font-montserrat text-xs text-white/55 leading-relaxed">
                    Enhanced privacy protocols available for qualifying engagements.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Image Column */}
          <div className="relative min-h-[400px] lg:min-h-0 overflow-hidden">
            <img
              src="/assets/generated/discretion-vehicle.dim_1200x800.png"
              alt="Unmarked luxury vehicle — Salem Steamer discretion service"
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/30" />
            {/* Bottom gradient */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
