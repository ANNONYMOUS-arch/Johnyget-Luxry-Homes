import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageCircle } from 'lucide-react';
import { BRAND_ASSETS, BUSINESS_INFO, SERVICES, buildWhatsAppUrl } from '../data/business';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#173D32] text-[#F8F6F0] border-t border-[#C5A46D]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand & Address */}
          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-3">
              <img
                src={BRAND_ASSETS.logo}
                alt={BUSINESS_INFO.name}
                referrerPolicy="no-referrer"
                className="h-12 sm:h-14 w-auto object-contain rounded-sm border border-white/15"
              />
              <div>
                <p className="font-serif text-2xl font-semibold text-white tracking-tight">
                  {BUSINESS_INFO.name}
                </p>
                <p className="text-sm text-[#C5A46D] mt-0.5">{BUSINESS_INFO.category}</p>
              </div>
            </div>

            <div className="space-y-3 pt-2 text-sm text-[#F8F6F0]/85 leading-relaxed max-w-md">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 shrink-0 mt-1 text-[#C5A46D]" aria-hidden="true" />
                <span>{BUSINESS_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="py-1 hover:text-white underline-offset-4 hover:underline tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-1 hover:text-white underline-offset-4 hover:underline"
                >
                  Message us on WhatsApp
                </a>
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-serif text-lg font-semibold text-white">Navigation</h2>
            <ul className="space-y-1 text-sm text-[#F8F6F0]/80">
              <li>
                <Link to="/" className="py-1.5 inline-block hover:text-[#C5A46D] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="py-1.5 inline-block hover:text-[#C5A46D] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="py-1.5 inline-block hover:text-[#C5A46D] transition-colors">
                  Services & Properties
                </Link>
              </li>
              <li>
                <Link to="/contact" className="py-1.5 inline-block hover:text-[#C5A46D] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-4 space-y-3">
            <h2 className="font-serif text-lg font-semibold text-white">Our Services</h2>
            <ul className="space-y-1 text-sm text-[#F8F6F0]/80">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="py-1.5 inline-block hover:text-[#C5A46D] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F8F6F0]/70">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>Ekpoma, Edo State, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
