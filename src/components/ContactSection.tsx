import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Phone, MessageSquare, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

export default function ContactSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    location: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-0">
      {/* Hero background */}
      <div className="relative h-[320px] sm:h-[400px]">
        <img
          src="https://images.pexels.com/photos/33689718/pexels-photo-33689718.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=1920"
          alt="Construction site contact"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0d1f3c]/80" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-[#E07B39]" />
            <span className="text-[#E07B39] font-body text-[11px] font-semibold tracking-[0.35em] uppercase">
              Contact Us
            </span>
            <div className="w-8 h-[2px] bg-[#E07B39]" />
          </div>
          <h2 className="font-heading text-[36px] sm:text-[52px] font-bold text-white uppercase leading-tight">
            Start Your Project Today
          </h2>
          <p className="font-body text-[15px] text-gray-300 max-w-xl mt-4">
            Get a free consultation and cost estimate. Our construction experts will
            contact you within 24 hours.
          </p>
        </div>
      </div>

      {/* Contact cards + form */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
          <div ref={ref} className="grid lg:grid-cols-[1fr_2fr] gap-12">
            {/* Left: Quick Contact */}
            <div className={`transition-all duration-800 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <h3 className="font-heading text-[22px] font-bold text-[#1B3A6B] uppercase tracking-wide mb-8">
                Get In Touch
              </h3>

              <div className="space-y-5">
                {/* Phone */}
                <a
                  href="tel:+918149557467"
                  className="flex items-start gap-4 p-5 bg-[#f8f9fb] hover:bg-[#1B3A6B] group transition-colors"
                >
                  <div className="w-10 h-10 bg-[#1B3A6B] group-hover:bg-white flex items-center justify-center flex-shrink-0 transition-colors">
                    <Phone size={18} className="text-white group-hover:text-[#1B3A6B]" />
                  </div>
                  <div>
                    <div className="font-heading text-[12px] font-bold text-gray-400 group-hover:text-gray-200 uppercase tracking-wider mb-1 transition-colors">
                      Phone / Call
                    </div>
                    <div className="font-body text-[16px] font-semibold text-[#1B3A6B] group-hover:text-white transition-colors">
                      08149557467
                    </div>
                    <div className="font-body text-[12px] text-gray-400 group-hover:text-gray-300 transition-colors">
                      Mon–Sat: 9AM–7PM
                    </div>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/918149557467?text=Hello%20Dream%20Enterprises%2C%20I%20am%20interested%20in%20your%20construction%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-5 bg-[#f8f9fb] hover:bg-[#25D366] group transition-colors"
                >
                  <div className="w-10 h-10 bg-[#25D366] flex items-center justify-center flex-shrink-0">
                    <MessageSquare size={18} className="text-white" />
                  </div>
                  <div>
                    <div className="font-heading text-[12px] font-bold text-gray-400 group-hover:text-white/70 uppercase tracking-wider mb-1 transition-colors">
                      WhatsApp
                    </div>
                    <div className="font-body text-[16px] font-semibold text-[#1B3A6B] group-hover:text-white transition-colors">
                      Chat With Us
                    </div>
                    <div className="font-body text-[12px] text-gray-400 group-hover:text-white/70 transition-colors">
                      Quick response guaranteed
                    </div>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-start gap-4 p-5 bg-[#f8f9fb]">
                  <div className="w-10 h-10 bg-[#E07B39] flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} className="text-white" />
                  </div>
                  <div>
                    <div className="font-heading text-[12px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                      Office Location
                    </div>
                    <div className="font-body text-[14px] font-semibold text-[#1B3A6B]">
                      01, Shraddha Garden Row, Near Janakalyan Hospital,
                      Shiv Colony, Pandav Nagari, Sharda Vihar,
                      Nashik, Maharashtra 422102
                    </div>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4 p-5 bg-[#f8f9fb]">
                  <div className="w-10 h-10 bg-gray-100 flex items-center justify-center flex-shrink-0">
                    <Clock size={18} className="text-gray-500" />
                  </div>
                  <div>
                    <div className="font-heading text-[12px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                      Working Hours
                    </div>
                    <div className="font-body text-[14px] font-semibold text-[#1B3A6B]">
                      Monday – Saturday
                    </div>
                    <div className="font-body text-[12px] text-gray-400">
                      9:00 AM – 7:00 PM IST
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Enquiry Form */}
            <div className={`transition-all duration-800 delay-200 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              {!submitted ? (
                <form onSubmit={handleSubmit} className="bg-[#f8f9fb] p-8 lg:p-10">
                  <h3 className="font-heading text-[22px] font-bold text-[#1B3A6B] uppercase tracking-wide mb-8">
                    Send an Enquiry
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block font-body text-[11px] font-semibold text-gray-600 tracking-wider uppercase mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full bg-white border border-gray-200 px-4 py-3 font-body text-[14px] text-gray-700 focus:outline-none focus:border-[#1B3A6B] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block font-body text-[11px] font-semibold text-gray-600 tracking-wider uppercase mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full bg-white border border-gray-200 px-4 py-3 font-body text-[14px] text-gray-700 focus:outline-none focus:border-[#1B3A6B] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="block font-body text-[11px] font-semibold text-gray-600 tracking-wider uppercase mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full bg-white border border-gray-200 px-4 py-3 font-body text-[14px] text-gray-700 focus:outline-none focus:border-[#1B3A6B] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block font-body text-[11px] font-semibold text-gray-600 tracking-wider uppercase mb-2">
                        Service Required
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full bg-white border border-gray-200 px-4 py-3 font-body text-[14px] text-gray-700 focus:outline-none focus:border-[#1B3A6B] transition-colors"
                      >
                        <option value="">Select a service</option>
                        <option>Residential Construction</option>
                        <option>Commercial Construction</option>
                        <option>Property Development</option>
                        <option>Civil Construction</option>
                        <option>Turnkey Project</option>
                        <option>Renovation & Remodeling</option>
                        <option>Architecture & Planning</option>
                        <option>Structural Design</option>
                        <option>Project Management</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-5">
                    <label className="block font-body text-[11px] font-semibold text-gray-600 tracking-wider uppercase mb-2">
                      Project Location
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="City / Area of project"
                      className="w-full bg-white border border-gray-200 px-4 py-3 font-body text-[14px] text-gray-700 focus:outline-none focus:border-[#1B3A6B] transition-colors"
                    />
                  </div>

                  <div className="mb-7">
                    <label className="block font-body text-[11px] font-semibold text-gray-600 tracking-wider uppercase mb-2">
                      Project Details
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project — plot size, floors, type, timeline, budget range..."
                      className="w-full bg-white border border-gray-200 px-4 py-3 font-body text-[14px] text-gray-700 focus:outline-none focus:border-[#1B3A6B] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#1B3A6B] hover:bg-[#0d2447] disabled:opacity-70 text-white font-body font-bold text-[13px] tracking-widest uppercase py-4 transition-colors flex items-center justify-center gap-3"
                  >
                    {submitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        Send Enquiry
                      </>
                    )}
                  </button>

                  <p className="mt-4 font-body text-[11px] text-gray-400 text-center">
                    We respond to all enquiries within 24 hours. Your details are kept confidential.
                  </p>
                </form>
              ) : (
                <div className="bg-[#f8f9fb] p-10 flex flex-col items-center justify-center text-center min-h-[400px]">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle size={32} className="text-green-600" />
                  </div>
                  <h3 className="font-heading text-[24px] font-bold text-[#1B3A6B] uppercase mb-3">
                    Enquiry Received!
                  </h3>
                  <p className="font-body text-[14px] text-gray-500 leading-relaxed mb-6 max-w-sm">
                    Thank you for contacting Dream Enterprises. Our team will
                    reach out to you within 24 working hours.
                  </p>
                  <a
                    href="tel:+918149557467"
                    className="inline-flex items-center gap-2 bg-[#E07B39] text-white font-body font-semibold text-[13px] tracking-wider uppercase px-6 py-3 hover:bg-[#c96b2d] transition-colors"
                  >
                    <Phone size={15} />
                    Call Now: 08149557467
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
