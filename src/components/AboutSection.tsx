import { useInView } from 'react-intersection-observer';
import { CheckCircle2 } from 'lucide-react';

const values = [
  'Integrity in every project we undertake',
  'Uncompromising quality of construction',
  'Transparent pricing with no hidden costs',
  'On-time delivery, every time',
  'Post-completion warranty & support',
  'Use of ISI-marked, certified materials',
];

export default function AboutSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image Stack */}
          <div className={`relative transition-all duration-1000 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="relative">
              {/* Main image */}
              <div className="relative z-10 overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/8961065/pexels-photo-8961065.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=600"
                  alt="Engineers at construction site"
                  className="w-full h-[480px] object-cover"
                />
              </div>

              {/* Secondary image — bottom right overlap */}
              <div className="absolute -bottom-8 -right-8 w-[55%] z-20 border-4 border-white shadow-xl overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/8482551/pexels-photo-8482551.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=400"
                  alt="Engineer reviewing blueprints"
                  className="w-full h-[200px] object-cover"
                />
              </div>

              {/* Experience badge */}
              <div className="absolute -top-6 -right-6 z-30 bg-[#1B3A6B] text-white w-[110px] h-[110px] flex flex-col items-center justify-center shadow-xl">
                <span className="font-heading text-[34px] font-bold leading-none text-[#E07B39]">35+</span>
                <span className="font-body text-[10px] tracking-wider uppercase text-center leading-tight mt-1">Years of<br />Excellence</span>
              </div>

              {/* Decorative element */}
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border-2 border-[#E07B39] z-0" />
              <div className="absolute top-4 left-4 w-full h-full border border-[#1B3A6B]/10 z-0" />
            </div>
          </div>

          {/* Right: Content */}
          <div className={`transition-all duration-1000 delay-200 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[2px] bg-[#E07B39]" />
              <span className="text-[#E07B39] font-body text-[11px] font-semibold tracking-[0.35em] uppercase">
                About Our Company
              </span>
            </div>

            <h2 className="font-heading text-[36px] sm:text-[44px] font-bold text-[#1B3A6B] leading-tight mb-6 uppercase">
              Building Nashik's<br />Future Since 1989
            </h2>

            <p className="font-body text-[15px] text-gray-600 leading-relaxed mb-5">
              Dream Enterprises is a trusted name in the construction industry,
              headquartered in Nashik, Maharashtra. With over three and a half decades of hands-on
              experience, we have successfully delivered residential homes, commercial complexes,
              industrial structures, and large-scale civil projects across Nashik and surrounding areas.
            </p>

            <p className="font-body text-[15px] text-gray-600 leading-relaxed mb-8">
              Founded on the principles of quality, trust, and engineering excellence, our company
              has earned the confidence of over 1,000 satisfied clients. We employ a dedicated team
              of civil engineers, architects, and skilled tradespeople who share one common goal:
              delivering structures built to last.
            </p>

            {/* Mission / Vision */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-[#f8f9fb] p-5 border-l-2 border-[#1B3A6B]">
                <h4 className="font-heading text-[13px] font-bold text-[#1B3A6B] tracking-wider uppercase mb-2">Our Mission</h4>
                <p className="font-body text-[13px] text-gray-600 leading-relaxed">
                  To deliver world-class construction with integrity, precision, and timely execution.
                </p>
              </div>
              <div className="bg-[#f8f9fb] p-5 border-l-2 border-[#E07B39]">
                <h4 className="font-heading text-[13px] font-bold text-[#1B3A6B] tracking-wider uppercase mb-2">Our Vision</h4>
                <p className="font-body text-[13px] text-gray-600 leading-relaxed">
                  To be Nashik's most respected construction company, known for landmark projects.
                </p>
              </div>
            </div>

            {/* Values List */}
            <ul className="space-y-2">
              {values.map((val, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-[#E07B39] mt-0.5 flex-shrink-0" />
                  <span className="font-body text-[14px] text-gray-600">{val}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
