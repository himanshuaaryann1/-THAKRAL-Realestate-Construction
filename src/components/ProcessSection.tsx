import { useInView } from 'react-intersection-observer';

const steps = [
  {
    number: '01',
    title: 'Consultation',
    description: 'We begin with an in-depth site visit and discussion to understand your requirements, budget, and vision.',
    image: 'https://images.pexels.com/photos/8961068/pexels-photo-8961068.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=400',
  },
  {
    number: '02',
    title: 'Planning',
    description: 'Our engineers prepare a detailed project plan covering scope, timeline, budget estimates, and procurement schedule.',
    image: 'https://images.pexels.com/photos/6281167/pexels-photo-6281167.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=400',
  },
  {
    number: '03',
    title: 'Design',
    description: 'Architects create 2D/3D designs, structural drawings, and elevation plans tailored to your plot and preferences.',
    image: 'https://images.pexels.com/photos/8482546/pexels-photo-8482546.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=400',
  },
  {
    number: '04',
    title: 'Site Preparation',
    description: 'Site clearing, soil testing, layout marking, and preparation for excavation and foundation work begins.',
    image: 'https://images.pexels.com/photos/21033111/pexels-photo-21033111.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=400',
  },
  {
    number: '05',
    title: 'Foundation',
    description: 'Deep foundation work using quality concrete mix ratios and TMT rebar as per structural engineer specifications.',
    image: 'https://images.pexels.com/photos/29735767/pexels-photo-29735767.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=400',
  },
  {
    number: '06',
    title: 'Structure Work',
    description: 'RCC frame construction — columns, beams, slabs — following approved structural drawings and site quality checks.',
    image: 'https://images.pexels.com/photos/14546924/pexels-photo-14546924.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=400',
  },
  {
    number: '07',
    title: 'Finishing',
    description: 'Brickwork, plastering, electrical, plumbing, flooring, painting, and all finishing works to premium standards.',
    image: 'https://images.pexels.com/photos/37121398/pexels-photo-37121398.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=400',
  },
  {
    number: '08',
    title: 'Quality Inspection',
    description: 'Rigorous quality audit at every stage — concrete strength tests, waterproofing checks, and final snag list clearance.',
    image: 'https://images.pexels.com/photos/8961006/pexels-photo-8961006.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=400',
  },
  {
    number: '09',
    title: 'Project Handover',
    description: 'Complete handover with all documents, warranties, completion certificates, and a thorough walkthrough with the client.',
    image: 'https://images.pexels.com/photos/8961007/pexels-photo-8961007.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=400',
  },
];

export default function ProcessSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="process" className="py-24 bg-[#f8f9fb]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={ref} className={`mb-16 transition-all duration-800 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-[#E07B39]" />
            <span className="text-[#E07B39] font-body text-[11px] font-semibold tracking-[0.35em] uppercase">
              How We Work
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <h2 className="font-heading text-[36px] sm:text-[44px] font-bold text-[#1B3A6B] leading-tight uppercase">
              Our Construction<br />Process
            </h2>
            <p className="font-body text-[14px] text-gray-500 max-w-sm leading-relaxed">
              A systematic, transparent 9-step process that ensures every project is delivered on time,
              within budget, and to the highest quality standards.
            </p>
          </div>
        </div>

        {/* Steps — alternating layout */}
        <div className="space-y-0">
          {steps.map((step, i) => (
            <ProcessStep key={i} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessStep({ step, index }: { step: typeof steps[0]; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`grid md:grid-cols-2 gap-0 items-stretch transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: '100ms' }}
    >
      {/* Image side */}
      <div className={`relative h-[240px] md:h-auto overflow-hidden ${isEven ? 'md:order-1' : 'md:order-2'}`}>
        <img
          src={step.image}
          alt={step.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[#0d1f3c]/40" />
        {/* Step number overlay */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-heading text-[80px] font-bold text-white/20">
          {step.number}
        </div>
      </div>

      {/* Content side */}
      <div className={`flex items-center bg-white p-10 lg:p-14 ${isEven ? 'md:order-2' : 'md:order-1'}`}>
        <div>
          <div className="flex items-center gap-4 mb-4">
            <span className="font-heading text-[40px] font-bold text-[#E07B39]/30 leading-none">
              {step.number}
            </span>
            <div className="w-px h-10 bg-gray-200" />
            <span className="font-body text-[11px] font-semibold text-[#E07B39] tracking-[0.3em] uppercase">
              Step {index + 1} of 9
            </span>
          </div>
          <h3 className="font-heading text-[26px] sm:text-[30px] font-bold text-[#1B3A6B] uppercase mb-4">
            {step.title}
          </h3>
          <p className="font-body text-[15px] text-gray-600 leading-relaxed">
            {step.description}
          </p>
          <div className="mt-6 h-[2px] w-12 bg-[#E07B39]" />
        </div>
      </div>
    </div>
  );
}
