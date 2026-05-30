import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Process', href: '#process' },
  { label: 'Materials', href: '#materials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);

      const sections = navLinks.map(l => l.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white shadow-lg border-b border-gray-100'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-[72px]">
            {/* Logo */}
            <button
              onClick={() => handleNavClick('#home')}
              className="flex items-center gap-3 group"
            >
              <div className="flex flex-col items-center justify-center w-10 h-10 bg-[#1B3A6B] relative">
                <span className="text-white font-heading font-bold text-[15px] leading-none">DE</span>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[#E07B39]" />
              </div>
              <div>
                <div className={`font-heading font-bold text-[13px] tracking-wider leading-tight uppercase transition-colors ${scrolled ? 'text-[#1B3A6B]' : 'text-white'}`}>
                  Dream Enterprises
                </div>
                <div className={`font-heading font-medium text-[11px] tracking-[0.15em] uppercase transition-colors ${scrolled ? 'text-[#E07B39]' : 'text-[#E07B39]'}`}>
                  & Construction
                </div>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-0">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  className={`px-4 py-2 text-[12px] font-body font-semibold tracking-wider uppercase transition-all duration-200 relative group ${
                    activeSection === link.href.replace('#', '')
                      ? scrolled ? 'text-[#E07B39]' : 'text-[#E07B39]'
                      : scrolled ? 'text-[#1B3A6B] hover:text-[#E07B39]' : 'text-white hover:text-[#E07B39]'
                  }`}
                >
                  {link.label}
                  <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-[#E07B39] transition-all duration-200 ${
                    activeSection === link.href.replace('#', '') ? 'w-full' : 'w-0 group-hover:w-full'
                  }`} />
                </button>
              ))}
            </nav>

            {/* Call Button */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+918149557467"
                className="flex items-center gap-2 bg-[#E07B39] hover:bg-[#c96b2d] text-white px-4 py-2.5 text-[12px] font-body font-semibold tracking-wider uppercase transition-all duration-200"
              >
                <Phone size={14} />
                08149557467
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? (
                <X size={24} className={scrolled ? 'text-[#1B3A6B]' : 'text-white'} />
              ) : (
                <Menu size={24} className={scrolled ? 'text-[#1B3A6B]' : 'text-white'} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 shadow-xl">
            <div className="px-4 py-4">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.href)}
                  className="block w-full text-left px-3 py-3 text-[13px] font-body font-semibold tracking-wider uppercase text-[#1B3A6B] hover:text-[#E07B39] hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0"
                >
                  {link.label}
                </button>
              ))}
              <a
                href="tel:+917988224583"
                className="flex items-center justify-center gap-2 mt-4 bg-[#1B3A6B] text-white px-4 py-3 text-[13px] font-body font-semibold tracking-wider uppercase"
              >
                <Phone size={15} />
                +91 79882 24583
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Sticky WhatsApp + Call buttons */}
      <div className="fixed right-5 bottom-6 z-[998] flex flex-col gap-3">
        {/* WhatsApp */}
              <a
                href="https://wa.me/918149557467?text=Hello%20Dream%20Enterprises%2C%20I%20am%20interested%20in%20your%20construction%20services."
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-12 h-12 rounded-full shadow-lg transition-transform hover:scale-110"
          style={{ backgroundColor: '#25D366' }}
          title="Chat on WhatsApp"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-6 h-6">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </a>

        {/* Call */}
              <a
                href="tel:+918149557467"
                className="flex items-center justify-center w-12 h-12 rounded-full bg-[#1B3A6B] shadow-lg transition-transform hover:scale-110"
                title="Call Now"
              >
          <Phone size={20} className="text-white" />
        </a>
      </div>
    </>
  );
}
