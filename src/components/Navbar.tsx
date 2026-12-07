import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { BRAND_ASSETS, BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services & Properties' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 bg-[#F8F6F0]/95 backdrop-blur-sm border-b border-[#173D32]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-3 sm:gap-8">
        {/* Zone 1: Brand logo */}
        <Link
          to="/"
          aria-label={BUSINESS_INFO.name}
          className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173D32]"
        >
          <img
            src={BRAND_ASSETS.logo}
            alt={BUSINESS_INFO.name}
            referrerPolicy="no-referrer"
            className="h-9 sm:h-12 w-auto object-contain rounded-sm border border-[#173D32]/15"
          />
        </Link>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173D32] ${
                  isActive
                    ? 'border-[#C5A46D] text-[#173D32]'
                    : 'border-transparent text-[#252A27]/80 hover:text-[#173D32] hover:border-[#C5A46D]/50'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Primary action (Desktop) */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 text-sm font-medium bg-[#173D32] text-white rounded-sm hover:bg-[#102B23] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173D32] focus-visible:ring-offset-2"
          >
            Chat on WhatsApp
          </a>
        </div>

        {/* Mobile quick WhatsApp + menu toggle */}
        <div className="md:hidden flex items-center gap-2 shrink-0">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-3 min-h-[40px] text-xs font-medium bg-[#173D32] text-white rounded-sm hover:bg-[#102B23] whitespace-nowrap"
          >
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center w-11 h-11 text-[#173D32] border border-[#173D32]/20 rounded-sm hover:bg-[#173D32]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173D32]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-[#173D32]/12 px-4 py-5 space-y-3 shadow-sm">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3 min-h-[48px] flex items-center text-base font-medium rounded-sm transition-colors ${
                    isActive
                      ? 'bg-[#173D32]/8 text-[#173D32]'
                      : 'text-[#252A27] hover:bg-[#F8F6F0]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="pt-4 border-t border-[#173D32]/12 flex flex-col gap-3">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-4 min-h-[48px] text-sm font-medium text-[#173D32] border border-[#173D32]/30 rounded-sm hover:bg-[#F8F6F0]"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 min-h-[48px] text-sm font-medium bg-[#173D32] text-white rounded-sm hover:bg-[#102B23]"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
