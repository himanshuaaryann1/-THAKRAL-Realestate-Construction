import { useState, useRef, useCallback } from 'react';
import { useInView } from 'react-intersection-observer';

const projects = [
  {
    title: 'Residential Renovation — Model Town, Nashik',
    before: 'https://images.pexels.com/photos/14546924/pexels-photo-14546924.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    after: 'https://images.pexels.com/photos/7031594/pexels-photo-7031594.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    beforeLabel: 'During Construction',
    afterLabel: 'Completed',
  },
  {
    title: 'Commercial Complex — GT Road, Nashik',
    before: 'https://images.pexels.com/photos/37687676/pexels-photo-37687676.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    after: 'https://images.pexels.com/photos/19969239/pexels-photo-19969239.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    beforeLabel: 'Structure Phase',
    afterLabel: 'Completed',
  },
  {
    title: 'Villa Project — Nashik, Maharashtra',
    before: 'https://images.pexels.com/photos/29735767/pexels-photo-29735767.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    after: 'https://images.pexels.com/photos/13600836/pexels-photo-13600836.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    beforeLabel: 'Foundation Work',
    afterLabel: 'Completed',
  },
];

interface SliderProps {
  before: string;
  after: string;
  beforeLabel: string;
  afterLabel: string;
}

function ComparisonSlider({ before, after, beforeLabel, afterLabel }: SliderProps) {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;
    updatePosition(e.clientX);
  }, [isDragging, updatePosition]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    updatePosition(e.touches[0].clientX);
  }, [updatePosition]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[320px] sm:h-[420px] overflow-hidden cursor-col-resize select-none"
      onMouseMove={handleMouseMove}
      onMouseDown={() => setIsDragging(true)}
      onMouseUp={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
      onTouchMove={handleTouchMove}
      onTouchStart={() => setIsDragging(true)}
      onTouchEnd={() => setIsDragging(false)}
    >
      {/* After image (full) */}
      <img
        src={after}
        alt={afterLabel}
        className="absolute inset-0 w-full h-full object-cover"
        draggable={false}
      />

      {/* Before image (clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${position}%` }}
      >
        <img
          src={before}
          alt={beforeLabel}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ width: `${10000 / position}%`, maxWidth: 'none' }}
          draggable={false}
        />
      </div>

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 w-[2px] bg-white shadow-lg"
        style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
      >
        {/* Handle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center border-2 border-[#1B3A6B]">
          <div className="flex gap-1">
            <div className="w-[3px] h-4 bg-[#1B3A6B] rounded-full" />
            <div className="w-[3px] h-4 bg-[#1B3A6B] rounded-full" />
          </div>
        </div>
      </div>

      {/* Labels */}
      <div className="absolute top-4 left-4 bg-[#0d1f3c]/80 backdrop-blur-sm text-white px-3 py-1.5 font-body text-[11px] font-semibold tracking-wider uppercase">
        {beforeLabel}
      </div>
      <div className="absolute top-4 right-4 bg-[#E07B39]/90 backdrop-blur-sm text-white px-3 py-1.5 font-body text-[11px] font-semibold tracking-wider uppercase">
        {afterLabel}
      </div>
    </div>
  );
}

export default function BeforeAfterGallery() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [activeProject, setActiveProject] = useState(0);

  return (
    <section className="py-24 bg-[#0d1f3c]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={ref} className={`mb-12 transition-all duration-800 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-[#E07B39]" />
            <span className="text-[#E07B39] font-body text-[11px] font-semibold tracking-[0.35em] uppercase">
              Transformation
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="font-heading text-[36px] sm:text-[44px] font-bold text-white leading-tight uppercase">
              Before & After<br />Gallery
            </h2>
            <p className="font-body text-[14px] text-gray-400 max-w-sm leading-relaxed">
              Drag the slider to see the transformation our team delivers — from raw construction
              to finished excellence.
            </p>
          </div>
        </div>

        {/* Project selector */}
        <div className="flex flex-wrap gap-3 mb-6">
          {projects.map((_p, i) => (
            <button
              key={i}
              onClick={() => setActiveProject(i)}
              className={`px-4 py-2 font-body text-[12px] font-semibold tracking-wider uppercase transition-all ${
                activeProject === i
                  ? 'bg-[#E07B39] text-white'
                  : 'border border-white/20 text-gray-400 hover:border-white/40 hover:text-white'
              }`}
            >
              Project {i + 1}
            </button>
          ))}
        </div>

        {/* Slider */}
        <div className={`transition-all duration-600 ${inView ? 'opacity-100 scale-100' : 'opacity-0 scale-98'}`}>
          <ComparisonSlider
            before={projects[activeProject].before}
            after={projects[activeProject].after}
            beforeLabel={projects[activeProject].beforeLabel}
            afterLabel={projects[activeProject].afterLabel}
          />
          <div className="bg-[#0d1f3c] border-t border-white/10 px-6 py-4">
            <div className="font-heading text-[14px] font-bold text-white tracking-wider uppercase">
              {projects[activeProject].title}
            </div>
            <div className="font-body text-[12px] text-gray-400 mt-1">
              Drag the slider left or right to compare construction phases
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
