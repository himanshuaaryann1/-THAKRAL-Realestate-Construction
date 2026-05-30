import { useState, useEffect } from 'react';
import { ChevronDown, Phone } from 'lucide-react';

const heroSlides = [
  {
    image: 'https://images.pexels.com/photos/32826199/pexels-photo-32826199.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920',
    alt: 'Indian construction workers at construction site',
  },
  {
    image: 'https://images.pexels.com/photos/37687676/pexels-photo-37687676.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920',
    alt: 'Busy construction site with steel framework',
  },
  {
    image: 'https://images.pexels.com/photos/33689718/pexels-photo-33689718.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920',
    alt: 'Urban construction site with cranes',
  },
];

const stats = [
  { value: '35+', label: 'Years Experience' },
  { value: '500+', label: 'Projects Completed' },
  { value: '1000+', label: 'Happy Clients' },
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative w-full h-screen min-h-[600px] overflow-hidden">
      {/* Background Slides */}
      {heroSlides.map((slide, index) => (
        <div
          key={index}
          className="absolute inset-0 transition-opacity duration-1500"
          style={{ opacity: currentSlide === index ? 1 : 0, transitionDuration: '1.5s' }}
        >
          <img
            src={slide.image}
            alt={slide.alt}
            className="w-full h-full object-cover object-center"
            loading={index === 0 ? 'eager' : 'lazy'}
          />
        </div>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 hero-overlay" />

      {/* Diagonal accent bar */}
      <div
        className="absolute bottom-0 right-0 w-[45%] h-[6px] bg-[#E07B39]"
        style={{ opacity: 0.9 }}
      />

      {/* Content */}
      <div className={`absolute inset-0 flex flex-col justify-center transition-all duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
          <div className="max-w-3xl">
            {/* Top label */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[2px] bg-[#E07B39]" />
              <span className="text-[#E07B39] font-body text-[11px] font-semibold tracking-[0.35em] uppercase">
                Nashik, Maharashtra — Est. 1989
              </span>
            </div>

            {/* Main headline */}
            <h1 className="font-heading text-[42px] sm:text-[54px] lg:text-[68px] font-bold text-white leading-[1.05] tracking-wide uppercase mb-6">
              BUILDING TRUST<br />
              <span className="text-[#E07B39]">THROUGH QUALITY</span><br />
              CONSTRUCTION
            </h1>

            {/* Subheadline */}
            <p className="font-body text-[15px] sm:text-[17px] text-gray-200 leading-relaxed max-w-xl mb-10 font-light">
              Professional Construction & Real Estate Solutions in Nashik, Maharashtra.
              Delivering excellence in residential, commercial, and civil projects since 1989.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-14">
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center justify-center gap-2 bg-[#E07B39] hover:bg-[#c96b2d] text-white font-body font-semibold text-[13px] tracking-[0.15em] uppercase px-8 py-4 transition-all duration-200 hover:shadow-lg"
              >
                Get Free Quote
              </button>
              <a
                href="tel:+918149557467"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/40 text-white font-body font-semibold text-[13px] tracking-[0.15em] uppercase px-8 py-4 transition-all duration-200 backdrop-blur-sm"
              >
                <Phone size={15} />
                08149557467
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-row gap-0 divide-x divide-white/20">
              {stats.map((stat, i) => (
                <div key={i} className="px-6 first:pl-0 last:pr-0 py-2">
                  <div className="font-heading text-[28px] sm:text-[34px] font-bold text-white leading-none">
                    {stat.value}
                  </div>
                  <div className="font-body text-[11px] text-gray-300 tracking-wider uppercase mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`transition-all duration-300 ${
              i === currentSlide ? 'w-8 h-[3px] bg-[#E07B39]' : 'w-3 h-[3px] bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>

      {/* Scroll indicator removed per update request */}
    </section>
  );
}
