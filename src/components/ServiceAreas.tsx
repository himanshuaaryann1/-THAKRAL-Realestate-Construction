import { useInView } from 'react-intersection-observer';
import { MapPin } from 'lucide-react';

const areas = [
  {
    city: 'Nashik',
    state: 'Maharashtra',
    type: 'Headquarters',
    description: 'Our main office and primary operating zone. Full range of residential and commercial construction services across Nashik.',
    isHQ: true,
  },
];

export default function ServiceAreas() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 bg-[#f8f9fb]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={ref} className={`mb-16 transition-all duration-800 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-[#E07B39]" />
            <span className="text-[#E07B39] font-body text-[11px] font-semibold tracking-[0.35em] uppercase">
              Where We Work
            </span>
          </div>
          <h2 className="font-heading text-[36px] sm:text-[44px] font-bold text-[#1B3A6B] leading-tight uppercase">
            Service Areas Across<br />Nashik
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Map placeholder */}
          <div className={`transition-all duration-800 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="relative overflow-hidden bg-white border border-gray-200 shadow-sm">
              {/* Google Maps Embed */}
              <iframe
                title="Dream Enterprises - Nashik, Maharashtra"
                src="https://maps.google.com/maps?q=Nashik%2C%20Maharashtra&output=embed"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="map-container"
              />
              {/* Map overlay label */}
              <div className="absolute top-4 left-4 bg-[#1B3A6B] text-white px-4 py-2.5 shadow-lg">
                <div className="flex items-center gap-2">
                  <MapPin size={14} className="text-[#E07B39]" />
                  <div>
                    <div className="font-heading text-[12px] font-bold tracking-wider uppercase">Headquarters</div>
                    <div className="font-body text-[11px] text-gray-300">Nashik, Maharashtra</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Address card */}
            <div className="mt-4 bg-white border border-gray-100 p-6 shadow-sm">
              <h4 className="font-heading text-[14px] font-bold text-[#1B3A6B] uppercase tracking-wider mb-3">
                Office Address
              </h4>
              <p className="font-body text-[14px] text-gray-600 leading-relaxed">
                Dream Enterprises<br />
                01, Shraddha Garden Row, Near Janakalyan Hospital,<br />
                Shiv Colony, Pandav Nagari, Sharda Vihar,<br />
                Nashik, Maharashtra 422102
              </p>
              <div className="mt-3 pt-3 border-t border-gray-100 flex items-center gap-4">
                <a
                  href="tel:+918149557467"
                  className="font-body text-[13px] font-semibold text-[#1B3A6B] hover:text-[#E07B39] transition-colors"
                >
                  08149557467
                </a>
                <span className="text-gray-300">|</span>
                <span className="font-body text-[12px] text-gray-400">Mon–Sat: 9AM–7PM</span>
              </div>
            </div>
          </div>

          {/* Areas List */}
          <div className={`transition-all duration-800 delay-200 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="space-y-4">
              {areas.map((area, i) => (
                <div
                  key={i}
                  className={`flex gap-5 p-5 border transition-colors hover:border-[#1B3A6B] group ${
                    area.isHQ ? 'border-[#E07B39] bg-white' : 'border-gray-100 bg-white'
                  }`}
                >
                  <div className={`mt-1 w-8 h-8 flex items-center justify-center flex-shrink-0 ${
                    area.isHQ ? 'bg-[#E07B39]' : 'bg-gray-100 group-hover:bg-[#1B3A6B]'
                  } transition-colors`}>
                    <MapPin size={15} className={area.isHQ ? 'text-white' : 'text-gray-400 group-hover:text-white'} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-heading text-[15px] font-bold text-[#1B3A6B] uppercase group-hover:text-[#E07B39] transition-colors">
                        {area.city}
                      </h4>
                      <span className={`text-[10px] font-body font-bold tracking-widest uppercase px-2 py-0.5 ${
                        area.isHQ
                          ? 'bg-[#E07B39] text-white'
                          : area.type === 'Active Zone'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-500'
                      }`}>
                        {area.type}
                      </span>
                    </div>
                    <div className="font-body text-[11px] text-gray-400 mb-1.5">{area.state}</div>
                    <p className="font-body text-[13px] text-gray-500 leading-relaxed">
                      {area.description}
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
