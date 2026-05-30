import { Phone, MapPin, Mail, ExternalLink } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Construction Process', href: '#process' },
  { label: 'Materials', href: '#materials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

const services = [
  'Residential Construction',
  'Commercial Construction',
  'Property Development',
  'Civil Construction',
  'Turnkey Projects',
  'Renovation & Remodeling',
  'Architecture Planning',
  'Structural Design',
  'Project Management',
];

const areas = ['Nashik'];

const handleNavClick = (href: string) => {
  const id = href.replace('#', '');
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

export default function Footer() {
  return (
    <footer className="bg-[#080f1e] text-white">
      {/* Top bar */}
      <div className="bg-[#E07B39]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Phone size={16} className="text-white" />
              <span className="font-body font-semibold text-[13px] tracking-wide text-white">
                Need a quote? Call us now:
              </span>
            </div>
            <a
              href="tel:+918149557467"
              className="font-heading font-bold text-[20px] text-white tracking-wider hover:underline"
            >
              08149557467
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Company Info */}
          <div className="lg:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex flex-col items-center justify-center w-10 h-10 bg-[#E07B39] relative">
                <span className="text-white font-heading font-bold text-[15px] leading-none">DE</span>
              </div>
              <div>
                <div className="font-heading font-bold text-[12px] tracking-wider leading-tight uppercase text-white">
                  Dream Enterprises
                </div>
                <div className="font-heading font-medium text-[10px] tracking-[0.15em] uppercase text-[#E07B39]">
                  & Construction
                </div>
              </div>
            </div>

            <p className="font-body text-[13px] text-gray-400 leading-relaxed mb-6">
              Building trust and creating landmarks across Nashik, Maharashtra since 1989.
              Specialists in residential, commercial, and civil construction.
            </p>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin size={14} className="text-[#E07B39] mt-0.5 flex-shrink-0" />
                <span className="font-body text-[13px] text-gray-400">
                  01, Shraddha Garden Row, Near Janakalyan Hospital, Shiv Colony, Pandav Nagari, Sharda Vihar, Nashik, Maharashtra 422102
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={14} className="text-[#E07B39] flex-shrink-0" />
                <a
                  href="tel:+918149557467"
                  className="font-body text-[13px] text-gray-400 hover:text-[#E07B39] transition-colors"
                >
                  08149557467
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={14} className="text-[#E07B39] flex-shrink-0" />
                <span className="font-body text-[13px] text-gray-400">
                  info@dreamenterprises.in
                </span>
              </div>
            </div>

            {/* WhatsApp button */}
            <a
              href="https://wa.me/918149557467"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-body font-semibold text-[12px] tracking-wider uppercase px-4 py-2.5 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-4 h-4">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Us
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-[13px] font-bold text-white tracking-[0.2em] uppercase mb-6 pb-3 border-b border-white/10">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="font-body text-[13px] text-gray-400 hover:text-[#E07B39] transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-3 h-[1.5px] bg-gray-600 group-hover:bg-[#E07B39] group-hover:w-5 transition-all" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-[13px] font-bold text-white tracking-[0.2em] uppercase mb-6 pb-3 border-b border-white/10">
              Our Services
            </h4>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service}>
                  <button
                    onClick={() => handleNavClick('#services')}
                    className="font-body text-[13px] text-gray-400 hover:text-[#E07B39] transition-colors flex items-center gap-2 group text-left"
                  >
                    <span className="w-3 h-[1.5px] bg-gray-600 group-hover:bg-[#E07B39] group-hover:w-5 transition-all flex-shrink-0" />
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas + Map */}
          <div>
            <h4 className="font-heading text-[13px] font-bold text-white tracking-[0.2em] uppercase mb-6 pb-3 border-b border-white/10">
              Service Areas
            </h4>
            <div className="flex flex-wrap gap-2 mb-6">
              {areas.map(area => (
                <span
                  key={area}
                  className="font-body text-[12px] text-gray-400 bg-white/5 border border-white/10 px-3 py-1 hover:border-[#E07B39] hover:text-[#E07B39] transition-colors cursor-default"
                >
                  {area}
                </span>
              ))}
            </div>

            {/* Mini map */}
            <div className="overflow-hidden border border-white/10">
                <iframe
                title="Dream Enterprises location map"
                src="https://maps.google.com/maps?q=Nashik%2C%20Maharashtra&output=embed"
                width="100%"
                height="160"
                style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(0.8)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <a
              href="https://maps.google.com/?q=Nashik+Maharashtra"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center gap-1.5 font-body text-[12px] text-gray-500 hover:text-[#E07B39] transition-colors"
            >
              <ExternalLink size={12} />
              Open in Google Maps
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="font-body text-[12px] text-gray-500 text-center md:text-left">
              &copy; {new Date().getFullYear()} Dream Enterprises. All rights reserved. | Nashik, Maharashtra, India
            </div>
            <div className="flex items-center gap-4">
              <span className="font-body text-[12px] text-gray-600">CIN: Available on request</span>
              <span className="text-gray-700">|</span>
              <span className="font-body text-[12px] text-gray-600">HRERA Registered</span>
            </div>
          </div>
          <div className="mt-3 font-body text-[11px] text-gray-600 text-center md:text-left">
            Building Trust. Creating Landmarks. — Est. 1989, Nashik, Maharashtra
          </div>
        </div>
      </div>
    </footer>
  );
}
