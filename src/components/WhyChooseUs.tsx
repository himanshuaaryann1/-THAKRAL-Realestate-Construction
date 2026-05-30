import { useInView } from 'react-intersection-observer';

const reasons = [
  {
    number: '01',
    title: '35+ Years Experience',
    description: 'Three decades of hands-on construction expertise across hundreds of diverse projects in Nashik and surrounding areas.',
  },
  {
    number: '02',
    title: 'Experienced Workforce',
    description: 'Our team of qualified civil engineers, site supervisors, and skilled tradespeople ensures precision at every stage.',
  },
  {
    number: '03',
    title: 'Modern Equipment',
    description: 'We use modern construction machinery and technology to ensure speed, accuracy, and structural integrity.',
  },
  {
    number: '04',
    title: 'Quality Materials',
    description: 'Only ISI-certified cement, TMT steel, and approved materials are used — ensuring long-term durability.',
  },
  {
    number: '05',
    title: 'Professional Engineers',
    description: 'Licensed civil and structural engineers oversee every project from foundation to finishing.',
  },
  {
    number: '06',
    title: 'Transparent Process',
    description: 'Clear contracts, detailed BOQ, regular progress updates, and zero hidden charges — full transparency.',
  },
  {
    number: '07',
    title: 'Dedicated Supervision',
    description: 'A dedicated site supervisor is assigned to every project for round-the-clock quality control.',
  },
  {
    number: '08',
    title: 'On-Time Delivery',
    description: 'Our project management system ensures adherence to timelines with milestone-based tracking.',
  },
];

export default function WhyChooseUs() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 bg-[#0d1f3c] relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 40px,
            rgba(255,255,255,0.5) 40px,
            rgba(255,255,255,0.5) 41px
          ), repeating-linear-gradient(
            90deg,
            transparent,
            transparent 40px,
            rgba(255,255,255,0.5) 40px,
            rgba(255,255,255,0.5) 41px
          )`
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <div ref={ref} className={`text-center mb-16 transition-all duration-800 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-[#E07B39]" />
            <span className="text-[#E07B39] font-body text-[11px] font-semibold tracking-[0.35em] uppercase">
              Why Choose Us
            </span>
            <div className="w-8 h-[2px] bg-[#E07B39]" />
          </div>
          <h2 className="font-heading text-[36px] sm:text-[48px] font-bold text-white leading-tight uppercase">
            The Dream Enterprises Difference
          </h2>
          <p className="font-body text-[15px] text-gray-400 max-w-2xl mx-auto mt-4 leading-relaxed">
            When you choose Dream Enterprises, you choose a company that treats your project as if it were our own.
            Our commitment goes beyond construction — we build relationships that last a lifetime.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0">
          {reasons.map((reason, i) => (
            <ReasonCard key={i} reason={reason} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={`mt-16 text-center transition-all duration-800 delay-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 bg-white/5 border border-white/10 px-10 py-8">
            <div className="text-center sm:text-left">
              <div className="font-heading text-[20px] font-bold text-white mb-1">
                Ready to Start Your Project?
              </div>
              <div className="font-body text-[13px] text-gray-400">
                Get a free consultation and cost estimate today.
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-[#E07B39] hover:bg-[#c96b2d] text-white font-body font-semibold text-[12px] tracking-wider uppercase px-6 py-3 transition-colors whitespace-nowrap"
              >
                Get Free Quote
              </button>
              <a
                href="tel:+918149557467"
                className="border border-white/30 hover:border-white/60 text-white font-body font-semibold text-[12px] tracking-wider uppercase px-6 py-3 transition-colors whitespace-nowrap"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReasonCard({ reason, index }: { reason: typeof reasons[0]; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`p-8 border border-white/10 hover:bg-white/5 transition-all duration-500 group ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 60}ms`, transitionDuration: '600ms' }}
    >
      <div className="font-heading text-[40px] font-bold text-white/10 mb-3 group-hover:text-[#E07B39]/30 transition-colors">
        {reason.number}
      </div>
      <h3 className="font-heading text-[15px] font-bold text-white tracking-wide uppercase mb-3 group-hover:text-[#E07B39] transition-colors">
        {reason.title}
      </h3>
      <p className="font-body text-[13px] text-gray-400 leading-relaxed">
        {reason.description}
      </p>
    </div>
  );
}
