import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { MapPin, Calendar, CheckSquare, Loader } from 'lucide-react';

type ProjectFilter = 'all' | 'completed' | 'ongoing' | 'residential' | 'commercial';

const projects = [
  {
    id: 1,
    title: 'Dream Residency – Sector 12',
    location: 'Nashik, Maharashtra',
    type: 'Residential',
    status: 'completed',
    category: 'residential',
    area: '4,200 sq ft',
    year: '2023',
    image: 'https://images.pexels.com/photos/7031594/pexels-photo-7031594.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
    description: 'A premium 4BHK residential bungalow with basement parking, RCC structure, and luxury finishes. Delivered ahead of schedule.',
  },
  {
    id: 2,
    title: 'Commercial Complex – GT Road',
    location: 'Nashik, Maharashtra',
    type: 'Commercial',
    status: 'completed',
    category: 'commercial',
    area: '12,500 sq ft',
    year: '2022',
    image: 'https://images.pexels.com/photos/19969239/pexels-photo-19969239.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
    description: 'A G+4 commercial complex with shops, offices, and basement car parking. Completed with full electrical and plumbing systems.',
  },
  {
    id: 3,
    title: 'Sharma Villa – Model Town',
    location: 'Nashik, Maharashtra',
    type: 'Residential',
    status: 'completed',
    category: 'residential',
    area: '3,800 sq ft',
    year: '2023',
    image: 'https://images.pexels.com/photos/13600836/pexels-photo-13600836.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
    description: 'Custom-designed luxury villa with swimming pool, landscaped garden, and premium imported fixtures. Client rating: Excellent.',
  },
  {
    id: 4,
    title: 'Industrial Warehouse – Phase II',
    location: 'Nashik, Maharashtra',
    type: 'Commercial',
    status: 'ongoing',
    category: 'commercial',
    area: '28,000 sq ft',
    year: '2024–2025',
    progress: 68,
    image: 'https://images.pexels.com/photos/37687676/pexels-photo-37687676.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
    description: 'Large-scale industrial warehouse with 15m clear height, pre-engineered building system, and dock levelers. Currently under construction.',
  },
  {
    id: 5,
    title: 'Gupta Apartments – Block A',
    location: 'Nashik, Maharashtra',
    type: 'Residential',
    status: 'ongoing',
    category: 'residential',
    area: '18,000 sq ft',
    year: '2024–2025',
    progress: 45,
    image: 'https://images.pexels.com/photos/15458299/pexels-photo-15458299.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
    description: 'A G+5 residential apartment block with 24 units, community hall, and covered parking. Foundation and slab work completed.',
  },
  {
    id: 6,
    title: 'Office Tower – Sector 29',
    location: 'Nashik, Maharashtra',
    type: 'Commercial',
    status: 'ongoing',
    category: 'commercial',
    area: '45,000 sq ft',
    year: '2024–2026',
    progress: 28,
    image: 'https://images.pexels.com/photos/33689718/pexels-photo-33689718.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
    description: 'A G+12 modern office tower with glass facade, centralized HVAC, and high-speed elevators. Structural work in progress.',
  },
];

const filters: { key: ProjectFilter; label: string }[] = [
  { key: 'all', label: 'All Projects' },
  { key: 'completed', label: 'Completed' },
  { key: 'ongoing', label: 'Ongoing' },
  { key: 'residential', label: 'Residential' },
  { key: 'commercial', label: 'Commercial' },
];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const filtered = projects.filter(p => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'completed' || activeFilter === 'ongoing') return p.status === activeFilter;
    return p.category === activeFilter;
  });

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={ref} className={`mb-12 transition-all duration-800 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-[#E07B39]" />
            <span className="text-[#E07B39] font-body text-[11px] font-semibold tracking-[0.35em] uppercase">
              Our Portfolio
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="font-heading text-[36px] sm:text-[44px] font-bold text-[#1B3A6B] leading-tight uppercase">
              Projects That<br />Define Excellence
            </h2>
            {/* Filters */}
            <div className="flex flex-wrap gap-2">
              {filters.map(f => (
                <button
                  key={f.key}
                  onClick={() => setActiveFilter(f.key)}
                  className={`px-4 py-2 text-[12px] font-body font-semibold tracking-wider uppercase transition-all duration-200 ${
                    activeFilter === f.key
                      ? 'bg-[#1B3A6B] text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`group bg-white border border-gray-100 shadow-sm hover:shadow-xl overflow-hidden transition-all duration-600 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${(index % 3) * 100}ms`, transitionDuration: '600ms' }}
    >
      {/* Image */}
      <div className="relative h-[240px] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1f3c]/80 via-[#0d1f3c]/20 to-transparent" />

        {/* Status badge */}
        <div className={`absolute top-4 right-4 px-3 py-1.5 text-[10px] font-body font-bold tracking-widest uppercase ${
          project.status === 'completed'
            ? 'bg-green-600 text-white'
            : 'bg-[#E07B39] text-white'
        }`}>
          {project.status === 'completed' ? (
            <span className="flex items-center gap-1.5"><CheckSquare size={11} /> Completed</span>
          ) : (
            <span className="flex items-center gap-1.5"><Loader size={11} className="animate-spin" /> Ongoing</span>
          )}
        </div>

        {/* Project type */}
        <div className="absolute top-4 left-4 px-3 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 text-[10px] font-body font-semibold text-white tracking-wider uppercase">
          {project.type}
        </div>

        {/* Bottom overlay content */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="font-heading text-[17px] font-bold text-white tracking-wide mb-1 uppercase">
            {project.title}
          </h3>
          <div className="flex items-center gap-1.5">
            <MapPin size={11} className="text-[#E07B39]" />
            <span className="font-body text-[11px] text-gray-300">{project.location}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Progress bar for ongoing */}
        {project.status === 'ongoing' && project.progress !== undefined && (
          <div className="mb-4">
            <div className="flex justify-between items-center mb-1.5">
              <span className="font-body text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Construction Progress</span>
              <span className="font-heading text-[13px] font-bold text-[#1B3A6B]">{project.progress}%</span>
            </div>
            <div className="h-[4px] bg-gray-100 overflow-hidden">
              <div
                className="h-full bg-[#E07B39] transition-all duration-1000"
                style={{ width: `${project.progress}%` }}
              />
            </div>
          </div>
        )}

        <p className="font-body text-[13px] text-gray-500 leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Meta */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center gap-1.5">
            <Calendar size={13} className="text-gray-400" />
            <span className="font-body text-[12px] text-gray-500">{project.year}</span>
          </div>
          <div className="font-body text-[12px] font-semibold text-[#1B3A6B]">
            {project.area}
          </div>
        </div>
      </div>
    </div>
  );
}
