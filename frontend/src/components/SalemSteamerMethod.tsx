import { Search, Wrench, FileText, CheckCircle, ArrowRight } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Assessment',
    description: 'Comprehensive diagnostic evaluation using thermal imaging and moisture mapping to identify all affected areas.',
  },
  {
    number: '02',
    icon: Wrench,
    title: 'Restoration',
    description: 'Precision remediation executed by IICRC-certified technicians using industry-leading equipment and protocols.',
  },
  {
    number: '03',
    icon: FileText,
    title: 'Documentation',
    description: 'Certified laboratory analysis and complete photographic documentation for insurance and legal compliance.',
  },
  {
    number: '04',
    icon: CheckCircle,
    title: 'Client Assurance',
    description: 'Final walkthrough, clearance testing, and a comprehensive report package delivered directly to you.',
  },
];

export default function SalemSteamerMethod() {
  return (
    <section
      id="about"
      style={{ backgroundColor: '#F4F4F4' }}
      className="py-24 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-silver-dark" />
            <span className="font-montserrat text-xs font-medium text-charcoal/50 tracking-[0.3em] uppercase">
              Our Process
            </span>
            <div className="h-px w-10 bg-silver-dark" />
          </div>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-semibold text-navy">
            The Salem Steamer Method.
          </h2>
        </div>

        {/* Flowchart */}
        <div className="flex flex-col lg:flex-row items-stretch gap-0 mb-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="flex flex-col lg:flex-row items-stretch flex-1">
                {/* Step Card */}
                <div className="flex-1 bg-white border border-silver/40 p-8 flex flex-col relative group hover:shadow-luxury transition-all duration-200">
                  {/* Step number */}
                  <span className="font-playfair text-5xl font-semibold text-silver/30 leading-none mb-4 select-none">
                    {step.number}
                  </span>
                  <div className="w-10 h-10 flex items-center justify-center border border-charcoal/15 mb-5">
                    <Icon size={18} strokeWidth={1.5} className="text-navy" />
                  </div>
                  <h3 className="font-playfair text-xl font-semibold text-navy mb-3">
                    {step.title}
                  </h3>
                  <p className="font-montserrat text-sm text-charcoal/60 leading-loose">
                    {step.description}
                  </p>
                  {/* Top accent line */}
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-navy/0 group-hover:bg-navy transition-all duration-300" />
                </div>

                {/* Arrow connector */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex items-center justify-center w-8 flex-shrink-0 bg-transparent">
                    <ArrowRight size={18} className="text-silver-dark" strokeWidth={1.5} />
                  </div>
                )}
                {/* Mobile connector */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center py-2">
                    <div className="w-px h-6 bg-silver-dark/50" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Caption */}
        <p className="font-montserrat text-xs text-charcoal/45 tracking-[0.2em] uppercase text-center mb-16">
          Built on standardized operating procedures.
        </p>

        {/* Supporting Image */}
        <div className="relative overflow-hidden">
          <img
            src="/assets/generated/method-technician.dim_1200x600.png"
            alt="Salem Steamer technician performing precision restoration assessment"
            className="w-full h-64 md:h-80 lg:h-96 object-cover"
          />
          <div className="absolute inset-0 bg-navy/20" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <p className="font-playfair text-white text-xl md:text-2xl italic">
              "Precision. Protocol. Peace of mind."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
