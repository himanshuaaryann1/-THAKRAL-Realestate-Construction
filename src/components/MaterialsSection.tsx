import { useInView } from 'react-intersection-observer';
import { ShieldCheck } from 'lucide-react';

const materials = [
  {
    category: 'Cement',
    brands: 'UltraTech, ACC, Ambuja',
    standard: 'BIS IS 8112 / IS 1489',
    description: 'We use only 53-grade OPC and PPC cement from top manufacturers. Every batch is tested for consistency and strength.',
    icon: '🏗',
  },
  {
    category: 'TMT Steel',
    brands: 'SAIL, Tata Tiscon, SRMB',
    standard: 'IS 1786 Fe500D',
    description: 'Earthquake-resistant Fe-500D TMT bars from certified steel mills. Corrosion-resistant with high ductility.',
    icon: '⚙',
  },
  {
    category: 'Sand & Aggregates',
    brands: 'Locally Sourced, Tested',
    standard: 'IS 383 Graded',
    description: 'River sand, M-sand, and crushed aggregates sourced from approved quarries and sieve-tested on site.',
    icon: '🪨',
  },
  {
    category: 'Bricks & Blocks',
    brands: 'AAC Blocks, Red Bricks',
    standard: 'IS 2185 / IS 1077',
    description: 'ISI-certified fly ash bricks and AAC blocks for energy efficiency, sound insulation, and structural strength.',
    icon: '🧱',
  },
  {
    category: 'Waterproofing',
    brands: 'Dr. Fixit, Fosroc, STP',
    standard: 'IS 2645 Compliant',
    description: 'Premium waterproofing membranes, coatings, and admixtures applied by trained applicators with warranty.',
    icon: '💧',
  },
  {
    category: 'Paints & Finishes',
    brands: 'Asian Paints, Berger',
    standard: 'Interior & Exterior Grade',
    description: 'Weatherproof exterior and premium interior paints with anti-fungal properties and long-lasting colour.',
    icon: '🎨',
  },
  {
    category: 'Electrical Systems',
    brands: 'Havells, Finolex, Polycab',
    standard: 'IS 694 / IS 1554',
    description: 'FR/FRLS cables, MCBs, earthing systems, and distribution boards from certified electrical brands.',
    icon: '⚡',
  },
  {
    category: 'Plumbing & Sanitary',
    brands: 'Astral, Supreme, Hindware',
    standard: 'IS 4985 / IS 458',
    description: 'CPVC/uPVC pipes with lead-free fittings, concealed plumbing, and ISI-marked sanitary fixtures.',
    icon: '🔧',
  },
];

const qualityPoints = [
  'All materials tested at site before use',
  'Third-party quality audits available',
  'ISO & BIS certified material suppliers',
  'Concrete cube strength testing every pour',
  'Soil bearing capacity tested before foundation',
  'Waterproofing tested under water pressure',
];

export default function MaterialsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="materials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={ref} className={`mb-16 transition-all duration-800 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-[#E07B39]" />
            <span className="text-[#E07B39] font-body text-[11px] font-semibold tracking-[0.35em] uppercase">
              Quality Commitment
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <h2 className="font-heading text-[36px] sm:text-[44px] font-bold text-[#1B3A6B] leading-tight uppercase">
              Premium Materials.<br />Certified Standards.
            </h2>
            <p className="font-body text-[14px] text-gray-500 max-w-sm leading-relaxed">
              We believe great construction starts with great materials. Every material used on site
              is sourced from certified manufacturers and tested to Indian Standards (BIS).
            </p>
          </div>
        </div>

        {/* Materials Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {materials.map((mat, i) => (
            <MaterialCard key={i} material={mat} index={i} />
          ))}
        </div>

        {/* Quality Assurance Banner */}
        <div className="bg-[#0d1f3c] p-10 lg:p-14">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <ShieldCheck size={24} className="text-[#E07B39]" />
                <span className="font-heading text-[13px] font-bold text-[#E07B39] tracking-wider uppercase">
                  Quality Assurance
                </span>
              </div>
              <h3 className="font-heading text-[28px] sm:text-[34px] font-bold text-white uppercase mb-4">
                Our Quality Control Standards
              </h3>
              <p className="font-body text-[14px] text-gray-300 leading-relaxed">
                Every construction project undergoes rigorous quality control at each phase.
                Our in-house QC team and optional third-party auditors ensure your structure
                meets and exceeds national building standards.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {qualityPoints.map((point, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-[#E07B39] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span className="font-body text-[13px] text-gray-300">{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MaterialCard({ material, index }: { material: typeof materials[0]; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`group border border-gray-100 p-6 hover:border-[#1B3A6B] hover:shadow-lg transition-all duration-400 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${(index % 4) * 70}ms`, transitionDuration: '500ms' }}
    >
      <div className="text-[28px] mb-4 filter grayscale group-hover:grayscale-0 transition-all duration-300">
        {material.icon}
      </div>
      <h4 className="font-heading text-[15px] font-bold text-[#1B3A6B] tracking-wide uppercase mb-1.5 group-hover:text-[#E07B39] transition-colors">
        {material.category}
      </h4>
      <div className="font-body text-[11px] font-semibold text-[#E07B39] tracking-wider uppercase mb-1">
        {material.brands}
      </div>
      <div className="font-body text-[10px] text-gray-400 tracking-wider mb-3">
        {material.standard}
      </div>
      <p className="font-body text-[12px] text-gray-500 leading-relaxed">
        {material.description}
      </p>
    </div>
  );
}
