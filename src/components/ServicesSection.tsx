import { useInView } from 'react-intersection-observer';

const services = [
  {
    title: 'Residential Construction',
    description: 'Custom homes, bungalows, villas, and multi-floor residences built to your exact specifications with premium materials.',
    image: 'https://images.pexels.com/photos/7031594/pexels-photo-7031594.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    tag: '01',
  },
  {
    title: 'Commercial Construction',
    description: 'Offices, showrooms, shopping complexes, and commercial buildings crafted with structural integrity and modern design.',
    image: 'https://images.pexels.com/photos/2371922/pexels-photo-2371922.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    tag: '02',
  },
  {
    title: 'Property Development',
    description: 'End-to-end real estate development — from land acquisition and approvals to complete project delivery and sale.',
    image: 'https://images.pexels.com/photos/7031600/pexels-photo-7031600.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    tag: '03',
  },
  {
    title: 'Civil Construction',
    description: 'Roads, bridges, drainage systems, boundary walls, and large-scale civil infrastructure projects across Nashik and surrounding areas.',
    image: 'https://images.pexels.com/photos/19857804/pexels-photo-19857804.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    tag: '04',
  },
  {
    title: 'Turnkey Projects',
    description: 'Complete turnkey solutions — we handle planning, design, procurement, construction, and handover under one contract.',
    image: 'https://images.pexels.com/photos/8961007/pexels-photo-8961007.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    tag: '05',
  },
  {
    title: 'Renovation & Remodeling',
    description: 'Structural renovations, interior upgrades, and complete makeovers for old buildings with modern finishes.',
    image: 'https://images.pexels.com/photos/15406034/pexels-photo-15406034.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    tag: '06',
  },
  {
    title: 'Architecture & Planning',
    description: 'Expert architectural planning, 2D/3D design, structural drawings, and government approval documentation.',
    image: 'https://images.pexels.com/photos/8482821/pexels-photo-8482821.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    tag: '07',
  },
  {
    title: 'Structural Design',
    description: 'Advanced structural engineering — RCC design, earthquake-resistant structures, and soil testing for safe foundations.',
    image: 'https://images.pexels.com/photos/31197870/pexels-photo-31197870.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    tag: '08',
  },
  {
    title: 'Project Management',
    description: 'Dedicated project managers for overseeing timelines, procurement, contractor coordination, and quality checks.',
    image: 'https://images.pexels.com/photos/8961006/pexels-photo-8961006.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    tag: '09',
  },
];

export default function ServicesSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="services" className="py-24 bg-[#f8f9fb]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={ref} className={`mb-16 transition-all duration-800 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-[#E07B39]" />
            <span className="text-[#E07B39] font-body text-[11px] font-semibold tracking-[0.35em] uppercase">
              What We Build
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="font-heading text-[36px] sm:text-[44px] font-bold text-[#1B3A6B] leading-tight uppercase max-w-lg">
              Our Construction<br />Services
            </h2>
            <p className="font-body text-[14px] text-gray-500 max-w-sm leading-relaxed">
              From concept to completion, we deliver every type of construction project with precision,
              quality materials, and experienced engineering teams.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={i} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`service-card group bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${(index % 3) * 80}ms`, transitionDuration: '600ms' }}
    >
      {/* Image */}
      <div className="relative h-[220px] overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="service-card-img w-full h-full object-cover transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1f3c]/70 via-transparent to-transparent" />
        {/* Number tag */}
        <div className="absolute top-4 left-4 bg-[#E07B39] text-white font-heading font-bold text-[11px] tracking-widest px-2.5 py-1.5 uppercase">
          {service.tag}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-heading text-[18px] font-bold text-[#1B3A6B] tracking-wide uppercase mb-3 group-hover:text-[#E07B39] transition-colors">
          {service.title}
        </h3>
        <p className="font-body text-[13px] text-gray-500 leading-relaxed mb-4">
          {service.description}
        </p>
        <button
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="flex items-center gap-2 text-[12px] font-body font-semibold text-[#1B3A6B] hover:text-[#E07B39] tracking-wider uppercase transition-colors group"
        >
          Enquire Now
          <span className="w-0 h-[1.5px] bg-[#E07B39] transition-all duration-300 group-hover:w-6 inline-block" />
        </button>
      </div>
    </div>
  );
}
