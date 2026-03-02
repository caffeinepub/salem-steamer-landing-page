import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'What types of properties do you service?',
    answer:
      'Salem Steamer specializes in high-value residential and commercial properties throughout the greater Washington D.C. metropolitan area, including McLean, Potomac, Georgetown, and the surrounding region. We service historic estates, luxury condominiums, executive townhomes, private clubs, and commercial office suites. Our protocols are calibrated for properties where both the physical asset and the owner\'s reputation require the highest standard of care.',
  },
  {
    question: 'Are you IICRC certified?',
    answer:
      'Yes. All Salem Steamer technicians hold active IICRC (Institute of Inspection, Cleaning and Restoration Certification) credentials, including Water Damage Restoration (WRT), Applied Microbial Remediation (AMRT), and Applied Structural Drying (ASD) certifications. Our certifications are maintained through ongoing continuing education and are available for review upon request.',
  },
  {
    question: 'How do you handle discretion for high-profile clients?',
    answer:
      'Discretion is a core service offering, not an afterthought. Our Discretion Premium protocol includes unmarked vehicles, plain-clothed or minimally branded uniforms, restricted communication channels, and strict non-disclosure agreements for all personnel. We coordinate directly with estate managers, legal counsel, or personal assistants as preferred. No project details, photographs, or client information are ever shared externally.',
  },
  {
    question: 'Do you work with insurance providers?',
    answer:
      'Yes, and we go further than most. Salem Steamer retains a licensed public adjuster on behalf of every qualifying client at no additional cost to you. Our public adjuster advocates directly with your insurance carrier, reviews your policy for maximum coverage, and prepares a comprehensive claim package supported by our certified laboratory documentation. This service has consistently resulted in significantly higher claim settlements for our clients.',
  },
  {
    question: 'What is your emergency response time?',
    answer:
      'Salem Steamer maintains a 24/7 emergency response capability. For qualifying clients in our primary service area, we target an on-site response within two to four hours of initial contact. Emergency calls are routed directly to our on-call senior technician, not an answering service. To initiate an emergency response, call 571-344-3837 at any time.',
  },
];

export default function FAQ() {
  return (
    <section className="bg-offwhite py-24 px-6 lg:px-10">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-silver-dark" />
            <span className="font-montserrat text-xs font-medium text-charcoal/50 tracking-[0.3em] uppercase">
              Common Questions
            </span>
            <div className="h-px w-10 bg-silver-dark" />
          </div>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-semibold text-navy">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Accordion */}
        <Accordion type="single" collapsible className="space-y-2">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-white border border-silver/40 px-0 data-[state=open]:border-navy/30 transition-colors"
            >
              <AccordionTrigger className="font-playfair text-base md:text-lg font-medium text-navy px-8 py-6 hover:no-underline hover:text-navy text-left [&>svg]:text-silver-dark [&>svg]:flex-shrink-0">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="font-montserrat text-sm text-charcoal/65 leading-relaxed px-8 pb-6 pt-0">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
