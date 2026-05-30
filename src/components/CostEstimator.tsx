import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Calculator, AlertCircle } from 'lucide-react';

const constructionRates: Record<string, number> = {
  standard: 1800,
  premium: 2400,
  luxury: 3200,
};



export default function CostEstimator() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });
  const [plotSize, setPlotSize] = useState('');
  const [floors, setFloors] = useState('1');
  const [type, setType] = useState<'standard' | 'premium' | 'luxury'>('standard');
  const [estimate, setEstimate] = useState<{ min: number; max: number; builtUp: number } | null>(null);
  const [showResult, setShowResult] = useState(false);

  const calculate = () => {
    const size = parseFloat(plotSize);
    if (!size || size <= 0) return;

    const rate = constructionRates[type];
    const builtUpArea = size * 9 * 0.75 * parseFloat(floors);
    const baseMin = builtUpArea * rate * 0.95;
    const baseMax = builtUpArea * rate * 1.1;

    setEstimate({
      min: Math.round(baseMin),
      max: Math.round(baseMax),
      builtUp: Math.round(builtUpArea),
    });
    setShowResult(true);
  };

  const formatINR = (val: number) => {
    if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)} Cr`;
    if (val >= 100000) return `₹${(val / 100000).toFixed(2)} Lakh`;
    return `₹${val.toLocaleString('en-IN')}`;
  };

  const reset = () => {
    setShowResult(false);
    setEstimate(null);
    setPlotSize('');
    setFloors('1');
    setType('standard');
  };

  return (
    <section className="py-24 bg-[#f8f9fb]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div ref={ref} className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Info */}
          <div className={`transition-all duration-800 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[2px] bg-[#E07B39]" />
              <span className="text-[#E07B39] font-body text-[11px] font-semibold tracking-[0.35em] uppercase">
                Estimate Your Project
              </span>
            </div>
            <h2 className="font-heading text-[36px] sm:text-[44px] font-bold text-[#1B3A6B] leading-tight uppercase mb-6">
              Construction Cost<br />Estimator
            </h2>
            <p className="font-body text-[15px] text-gray-600 leading-relaxed mb-8">
              Get an approximate construction cost for your project. This is a preliminary estimate
              based on market rates in Nashik, Maharashtra. Final costs depend on site conditions, design complexity,
              and material specifications.
            </p>

            <div className="space-y-5">
              <div className="flex items-start gap-4 p-5 bg-white border border-gray-100">
                <div className="w-10 h-10 bg-[#1B3A6B] flex items-center justify-center flex-shrink-0">
                  <span className="font-heading font-bold text-[14px] text-white">01</span>
                </div>
                <div>
                  <h4 className="font-heading text-[14px] font-bold text-[#1B3A6B] uppercase tracking-wide mb-1">Standard Construction</h4>
                  <p className="font-body text-[13px] text-gray-500">Basic finishing, standard fixtures. ₹1,800–2,000/sq ft</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-5 bg-white border border-gray-100">
                <div className="w-10 h-10 bg-[#E07B39] flex items-center justify-center flex-shrink-0">
                  <span className="font-heading font-bold text-[14px] text-white">02</span>
                </div>
                <div>
                  <h4 className="font-heading text-[14px] font-bold text-[#1B3A6B] uppercase tracking-wide mb-1">Premium Construction</h4>
                  <p className="font-body text-[13px] text-gray-500">Quality finishes, premium tiles, modular kitchen. ₹2,400–2,800/sq ft</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-5 bg-white border border-gray-100">
                <div className="w-10 h-10 bg-[#0d1f3c] flex items-center justify-center flex-shrink-0">
                  <span className="font-heading font-bold text-[14px] text-white">03</span>
                </div>
                <div>
                  <h4 className="font-heading text-[14px] font-bold text-[#1B3A6B] uppercase tracking-wide mb-1">Luxury Construction</h4>
                  <p className="font-body text-[13px] text-gray-500">Imported materials, high-end fittings, premium design. ₹3,200+/sq ft</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Calculator */}
          <div className={`transition-all duration-800 delay-200 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="bg-white border border-gray-200 p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-8">
                <Calculator size={22} className="text-[#1B3A6B]" />
                <h3 className="font-heading text-[20px] font-bold text-[#1B3A6B] uppercase tracking-wider">
                  Calculate Now
                </h3>
              </div>

              {!showResult ? (
                <div className="space-y-6">
                  {/* Plot Size */}
                  <div>
                    <label className="block font-body text-[12px] font-semibold text-gray-600 tracking-wider uppercase mb-2">
                      Plot Size (in Sq Yards)
                    </label>
                    <input
                      type="number"
                      value={plotSize}
                      onChange={e => setPlotSize(e.target.value)}
                      placeholder="e.g., 100"
                      className="w-full border border-gray-200 px-4 py-3 font-body text-[14px] text-gray-800 focus:outline-none focus:border-[#1B3A6B] transition-colors"
                    />
                    {plotSize && (
                      <div className="text-[11px] text-gray-400 mt-1 font-body">
                        ≈ {(parseFloat(plotSize) * 9).toFixed(0)} sq ft
                      </div>
                    )}
                  </div>

                  {/* Floors */}
                  <div>
                    <label className="block font-body text-[12px] font-semibold text-gray-600 tracking-wider uppercase mb-2">
                      Number of Floors
                    </label>
                    <div className="grid grid-cols-5 gap-2">
                      {['1', '2', '3', '4', '5'].map(f => (
                        <button
                          key={f}
                          onClick={() => setFloors(f)}
                          className={`py-3 font-heading font-bold text-[15px] transition-all duration-200 ${
                            floors === f
                              ? 'bg-[#1B3A6B] text-white'
                              : 'border border-gray-200 text-gray-600 hover:border-[#1B3A6B] hover:text-[#1B3A6B]'
                          }`}
                        >
                          {f === '5' ? '5+' : f}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Construction Type */}
                  <div>
                    <label className="block font-body text-[12px] font-semibold text-gray-600 tracking-wider uppercase mb-2">
                      Construction Type
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['standard', 'premium', 'luxury'] as const).map(t => (
                        <button
                          key={t}
                          onClick={() => setType(t)}
                          className={`py-3 px-2 font-body font-semibold text-[12px] tracking-wider uppercase transition-all duration-200 ${
                            type === t
                              ? 'bg-[#E07B39] text-white'
                              : 'border border-gray-200 text-gray-600 hover:border-[#E07B39] hover:text-[#E07B39]'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={calculate}
                    disabled={!plotSize}
                    className="w-full bg-[#1B3A6B] hover:bg-[#0d2447] disabled:opacity-50 disabled:cursor-not-allowed text-white font-body font-bold text-[13px] tracking-widest uppercase py-4 transition-colors"
                  >
                    Calculate Estimate
                  </button>

                  <div className="flex items-start gap-2 text-[11px] text-gray-400 font-body">
                    <AlertCircle size={14} className="flex-shrink-0 mt-0.5" />
                    Indicative estimate only. Contact us for detailed BOQ and exact pricing.
                  </div>
                </div>
              ) : (
                <div>
                  <div className="bg-[#f8f9fb] p-6 mb-6 border-l-4 border-[#E07B39]">
                    <div className="font-body text-[12px] font-semibold text-gray-500 uppercase tracking-wider mb-3">
                      Estimated Construction Cost
                    </div>
                    <div className="font-heading text-[34px] font-bold text-[#1B3A6B] leading-none mb-1">
                      {formatINR(estimate!.min)}
                    </div>
                    <div className="font-body text-[14px] text-gray-500">
                      to {formatINR(estimate!.max)}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-3 bg-[#f8f9fb]">
                      <div className="font-heading text-[18px] font-bold text-[#1B3A6B]">{estimate!.builtUp}</div>
                      <div className="font-body text-[10px] text-gray-500 uppercase tracking-wider">Built-Up Sq Ft</div>
                    </div>
                    <div className="text-center p-3 bg-[#f8f9fb]">
                      <div className="font-heading text-[18px] font-bold text-[#1B3A6B]">{floors}F</div>
                      <div className="font-body text-[10px] text-gray-500 uppercase tracking-wider">Floors</div>
                    </div>
                    <div className="text-center p-3 bg-[#f8f9fb]">
                      <div className="font-heading text-[14px] font-bold text-[#E07B39] capitalize">{type}</div>
                      <div className="font-body text-[10px] text-gray-500 uppercase tracking-wider">Grade</div>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <button
                      onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                      className="w-full bg-[#E07B39] hover:bg-[#c96b2d] text-white font-body font-bold text-[12px] tracking-widest uppercase py-4 transition-colors"
                    >
                      Get Detailed Quote
                    </button>
                    <button
                      onClick={reset}
                      className="w-full border border-gray-200 hover:border-[#1B3A6B] text-gray-600 hover:text-[#1B3A6B] font-body font-semibold text-[12px] tracking-wider uppercase py-3 transition-colors"
                    >
                      Calculate Again
                    </button>
                  </div>

                  <p className="font-body text-[11px] text-gray-400 leading-relaxed">
                    * This is an approximate estimate. Actual cost depends on soil conditions, design, market rates,
                    and material specifications. Contact us for an accurate quotation.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
