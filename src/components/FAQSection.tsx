import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'What is the current construction cost per square foot in Nashik, Maharashtra?',
    answer:
      'Construction rates in Nashik vary based on grade and locality. Standard construction costs are subject to material and design choices. For an accurate estimate please contact us with project specifics.',
  },
  {
    question: 'How long does it take to construct a house in Nashik?',
    answer:
      'A standard 1,500-2,500 sq ft house typically takes 10-14 months from foundation to handover. Timeline depends on design complexity, weather, and site conditions. We provide a milestone-based schedule before starting.',
  },
  {
    question: 'Do you provide materials or is it client-supplied?',
    answer:
      'We offer both options. In our turnkey model, we procure all materials directly from certified manufacturers - ensuring quality control and better rates due to bulk buying. In a labour-contract model, the client procures materials and we provide the skilled workforce. We recommend the turnkey model for better quality assurance and accountability.',
  },
  {
    question: 'What is the payment structure for construction projects?',
    answer:
      'Our standard payment schedule is: 15% advance at contract signing, 20% after foundation completion, 20% after ground floor slab, 15% after first floor slab, 15% after brick and plaster work, 10% during finishing, and 5% upon final handover. This milestone-linked payment structure protects both parties.',
  },
  {
    question: 'Do you provide a warranty on your construction work?',
    answer:
      'Yes. We provide a 10-year structural warranty covering RCC framework defects and a 1-year defect liability period for all finishing work (plaster, paint, tiles, plumbing, electrical). Waterproofing comes with a 5-year warranty from the waterproofing manufacturer. All warranties are documented in the contract.',
  },
  {
    question: 'Do you handle government approvals and building permits?',
    answer:
      'Yes, we assist with the entire approval process - building plan approvals, structural NOCs, fire NOCs (if applicable), HRERA registration (if applicable), and completion certificates. Our in-house architects prepare approved drawings. Government fee charges are passed at actuals and are separate from construction costs.',
  },
  {
    question: 'Can you construct on a plot we already own?',
    answer:
      'Absolutely. Most of our residential projects are on client-owned plots. We start with a site visit to assess soil conditions, plot dimensions, and local regulations. We then prepare designs and get approvals. You can provide us your plot papers and registry for our documentation process.',
  },
  {
    question: 'Do you work in areas outside Nashik?',
    answer:
      'Yes. We actively work across Nashik and surrounding areas. For projects outside these areas, we evaluate feasibility based on project size and complexity. Contact us with your project location for confirmation.',
  },
];

export default function FAQSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-16">
          {/* Left */}
          <div ref={ref} className={`transition-all duration-800 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[2px] bg-[#E07B39]" />
              <span className="text-[#E07B39] font-body text-[11px] font-semibold tracking-[0.35em] uppercase">
                FAQ
              </span>
            </div>
            <h2 className="font-heading text-[36px] sm:text-[44px] font-bold text-[#1B3A6B] leading-tight uppercase mb-6">
              Frequently Asked Questions
            </h2>
            <p className="font-body text-[14px] text-gray-500 leading-relaxed mb-8">
              Common questions from clients planning their construction projects.
              If you have more questions, please call us or send an enquiry.
            </p>

            {/* Contact nudge */}
            <div className="bg-[#f8f9fb] p-6 border-l-2 border-[#E07B39]">
              <h4 className="font-heading text-[15px] font-bold text-[#1B3A6B] uppercase mb-2">
                Still have questions?
              </h4>
              <p className="font-body text-[13px] text-gray-500 mb-4">
                Our construction experts are available Mon-Sat, 9AM-7PM
              </p>
              <a
                href="tel:+918149557467"
                className="inline-flex items-center gap-2 bg-[#1B3A6B] text-white font-body font-semibold text-[12px] tracking-wider uppercase px-5 py-3 hover:bg-[#0d2447] transition-colors"
              >
                Call 08149557467
              </a>
            </div>

            {/* Site photo */}
            <div className="mt-6 overflow-hidden">
              <img
                src="https://images.pexels.com/photos/8961006/pexels-photo-8961006.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=500"
                alt="Engineer at site"
                className="w-full h-[220px] object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right: Accordion */}
          <div className={`transition-all duration-800 delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="space-y-0">
              {faqs.map((faq, i) => (
                <div key={i} className="faq-item border-b border-gray-100">
                  <button
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full text-left py-5 flex items-start gap-4 group"
                  >
                    <span
                      className={`mt-1 flex-shrink-0 w-6 h-6 flex items-center justify-center transition-colors ${
                        openIndex === i ? 'bg-[#E07B39] text-white' : 'bg-gray-100 text-gray-500 group-hover:bg-[#1B3A6B] group-hover:text-white'
                      }`}
                    >
                      {openIndex === i ? <Minus size={12} /> : <Plus size={12} />}
                    </span>
                    <span className={`font-body text-[14px] font-semibold leading-snug transition-colors ${
                      openIndex === i ? 'text-[#E07B39]' : 'text-[#1B3A6B] group-hover:text-[#E07B39]'
                    }`}>
                      {faq.question}
                    </span>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-400 ${
                      openIndex === i ? 'max-h-96 pb-5' : 'max-h-0'
                    }`}
                  >
                    <p className="font-body text-[13px] text-gray-500 leading-relaxed pl-10 pr-4">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
