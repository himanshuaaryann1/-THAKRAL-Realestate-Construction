import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';

const stats = [
  { end: 500, suffix: '+', label: 'Projects Completed', sublabel: 'Across Haryana & NCR' },
  { end: 35, suffix: '+', label: 'Years Experience', sublabel: 'Since 1989' },
  { end: 1000, suffix: '+', label: 'Happy Clients', sublabel: 'Satisfied Homeowners & Developers' },
  { end: 50, suffix: 'L+', label: 'Sq Ft Delivered', sublabel: 'Residential & Commercial' },
];

export default function StatsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/7461108/pexels-photo-7461108.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=1920"
          alt="Construction site background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0d1f3c]/85" />
      </div>

      {/* Diagonal line accents */}
      <div className="absolute top-0 left-0 w-full h-[4px] bg-[#E07B39]" />
      <div className="absolute bottom-0 left-0 w-full h-[4px] bg-[#E07B39]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-0 divide-y md:divide-y-0 divide-x divide-white/10">
          {stats.map((stat, i) => (
            <div
              key={i}
              className={`px-6 py-10 text-center transition-all duration-800 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div className="font-heading text-[52px] sm:text-[64px] font-bold text-[#E07B39] leading-none mb-2">
                {inView ? (
                  <CountUp end={stat.end} duration={2.5} suffix={stat.suffix} />
                ) : (
                  `0${stat.suffix}`
                )}
              </div>
              <div className="font-heading text-[14px] font-bold text-white tracking-wider uppercase mb-1">
                {stat.label}
              </div>
              <div className="font-body text-[12px] text-gray-400">
                {stat.sublabel}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
