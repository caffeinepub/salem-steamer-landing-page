import { Sparkles, Cog, ShieldCheck, FlaskConical } from 'lucide-react';

const features = [
  {
    icon: Sparkles,
    title: 'White-Glove Service',
    description:
      'Every engagement is handled with the precision and discretion befitting a luxury property. Our uniformed technicians treat your home with the same care as a private estate.',
    highlight: false,
  },
  {
    icon: Cog,
    title: 'Technical Expertise',
    description:
      'Our IICRC-certified specialists deploy advanced diagnostic equipment — thermal imaging, moisture mapping, and air quality analysis — to identify and remediate issues at their source.',
    highlight: false,
  },
  {
    icon: ShieldCheck,
    title: 'Public Adjuster (Paid by Us)',
    description:
      'We retain a licensed public adjuster on your behalf at absolutely no cost to you. This dedicated advocate works exclusively for you — not the insurance company — negotiating directly with your carrier to document every loss, challenge underpayments, and maximize your claim recovery. Salem Steamer covers the adjuster\'s fee entirely.',
    highlight: true,
  },
  {
    icon: FlaskConical,
    title: 'Certified Lab Report',
    description:
      'Every remediation project concludes with independent, accredited laboratory testing. We scientifically analyze post-remediation samples — air, surface, and bulk — to confirm that all contaminants have been fully eliminated. The resulting certified lab report provides irrefutable, court-admissible proof of remediation success for insurance claims, legal proceedings, or property resale.',
    highlight: false,
  },
];

export default function WhatSetsUsApart() {
  return (
    <section id="services" className="bg-offwhite py-24 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-silver-dark" />
            <span className="font-montserrat text-xs font-medium text-charcoal/50 tracking-[0.3em] uppercase">
              Our Distinction
            </span>
            <div className="h-px w-10 bg-silver-dark" />
          </div>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-semibold text-navy">
            What Sets Us Apart
          </h2>
        </div>

        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`relative flex flex-col p-8 transition-all duration-200 ${
                  feature.highlight
                    ? 'bg-navy text-white shadow-luxury-lg border-0'
                    : 'bg-white border border-silver/40 hover:border-silver hover:shadow-luxury'
                }`}
              >
                {feature.highlight && (
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-silver" />
                )}
                {feature.highlight && (
                  <span className="font-montserrat text-[9px] font-semibold tracking-[0.25em] uppercase text-silver mb-4 block">
                    No Extra Cost
                  </span>
                )}
                <div
                  className={`w-12 h-12 flex items-center justify-center mb-6 border ${
                    feature.highlight ? 'border-white/20' : 'border-charcoal/15'
                  }`}
                >
                  <Icon
                    size={22}
                    strokeWidth={1.5}
                    className={feature.highlight ? 'text-silver' : 'text-charcoal'}
                  />
                </div>
                <h3
                  className={`font-playfair text-xl font-semibold mb-4 leading-snug ${
                    feature.highlight ? 'text-white' : 'text-navy'
                  }`}
                >
                  {feature.title}
                </h3>
                <p
                  className={`font-montserrat text-sm leading-relaxed ${
                    feature.highlight ? 'text-white/75' : 'text-charcoal/65'
                  }`}
                >
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
