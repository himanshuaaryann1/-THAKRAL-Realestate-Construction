import { useInView } from 'react-intersection-observer';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Kumar Sharma',
    designation: 'Business Owner',
    location: 'Nashik, Maharashtra',
    project: 'Residential Bungalow - 3,200 sq ft',
    review: 'Dream Enterprises built our dream home with exceptional attention to detail. The team was professional, punctual, and the quality of work exceeded our expectations. The use of certified materials gave us complete peace of mind.',
    rating: 5,
    year: '2023',
  },
  {
    name: 'Sunita Devi Aggarwal',
    designation: 'Property Investor',
    location: 'Nashik, Maharashtra',
    project: 'Commercial Complex - G+3',
    review: 'We have completed two commercial projects with Dream Enterprises in the last 4 years. Both were delivered on time with excellent structural quality. Their project management approach is very transparent and professional.',
    rating: 5,
    year: '2022',
  },
  {
    name: 'Harinder Singh',
    designation: 'Government Employee',
    location: 'Nashik, Maharashtra',
    project: 'Independent House - 1,800 sq ft',
    review: 'As a first-time builder, I was nervous. But Dream Enterprises guided me throughout - from design approvals to final handover. The construction quality is superb and the finishing is exactly as planned.',
    rating: 5,
    year: '2023',
  },
  {
    name: 'Pradeep Malhotra',
    designation: 'Entrepreneur',
    location: 'Nashik, Maharashtra',
    project: 'Warehouse - 22,000 sq ft',
    review: 'Large industrial project completed in record time. Dream Enterprises handled the RCC structure, roofing, and all civil works with precision. Their machinery and workforce capacity is truly impressive.',
    rating: 5,
    year: '2022',
  },
  {
    name: 'Anjali & Vikram Nair',
    designation: 'NRI Clients',
    location: 'Dubai / Nashik',
    project: 'Luxury Villa - 4,500 sq ft',
    review: 'Being based in Dubai, we needed a contractor we could fully trust. Dream Enterprises provided weekly photo and video updates, regular engineer reports, and delivered a stunning villa that matches our international standards.',
    rating: 5,
    year: '2023',
  },
  {
    name: 'Mohan Lal Gupta',
    designation: 'Retired Banker',
    location: 'Nashik, Maharashtra',
    project: 'Home Renovation - Full House',
    review: 'Our 20-year-old house needed complete renovation. Dream Enterprises did a brilliant job - new electrical, plumbing, waterproofing, and full interior work. The transformation is remarkable. Very happy with the result.',
    rating: 5,
    year: '2024',
  },
];

const StarRating = ({ count }: { count: number }) => (
  <div className="flex gap-1">
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#E07B39">
        <path d="M7 0.5L8.74 5.11H13.5L9.63 7.89L11.07 12.5L7 9.72L2.93 12.5L4.37 7.89L0.5 5.11H5.26L7 0.5Z"/>
      </svg>
    ))}
  </div>
);

export default function Testimonials() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 bg-[#f8f9fb]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div ref={ref} className={`mb-16 transition-all duration-800 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-[#E07B39]" />
            <span className="text-[#E07B39] font-body text-[11px] font-semibold tracking-[0.35em] uppercase">
              Client Testimonials
            </span>
          </div>
          <h2 className="font-heading text-[36px] sm:text-[44px] font-bold text-[#1B3A6B] leading-tight uppercase">
            What Our Clients Say
          </h2>
          <p className="font-body text-[14px] text-gray-500 max-w-lg mt-3 leading-relaxed">
            Over 1,000 clients have trusted Dream Enterprises to build their homes and
            commercial spaces. Here is what some of them have to say.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} testimonial={t} index={i} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="font-body text-[12px] text-gray-400 italic">
            All reviews are from real clients. We do not fabricate or incentivize testimonials.
          </p>
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`testimonial-card bg-white p-7 shadow-sm hover:shadow-md transition-all duration-500 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${(index % 3) * 100}ms`, transitionDuration: '600ms' }}
    >
      <div className="mb-4">
        <Quote size={28} className="text-[#1B3A6B]/10" />
      </div>
      <div className="mb-4">
        <StarRating count={testimonial.rating} />
      </div>
      <blockquote className="font-body text-[14px] text-gray-600 leading-relaxed mb-6 italic">
        "{testimonial.review}"
      </blockquote>
      <div className="text-[11px] font-body font-semibold text-[#E07B39] tracking-wider uppercase mb-4 pb-4 border-b border-gray-100">
        {testimonial.project}
      </div>
      <div className="flex items-center justify-between">
        <div>
          <div className="font-heading text-[14px] font-bold text-[#1B3A6B] uppercase">
            {testimonial.name}
          </div>
          <div className="font-body text-[12px] text-gray-400">
            {testimonial.designation}, {testimonial.location}
          </div>
        </div>
        <div className="font-heading text-[12px] text-gray-300 font-bold">
          {testimonial.year}
        </div>
      </div>
    </div>
  );
}
