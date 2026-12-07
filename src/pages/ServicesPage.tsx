import { Link } from 'react-router-dom';
import { ArrowRight, Building, ClipboardCheck, Compass, Landmark, Map } from 'lucide-react';
import {
  BRAND_ASSETS,
  CONFIRMED_PROPERTIES,
  SERVICES,
} from '../data/business';
import { usePageMeta } from '../hooks/usePageMeta';
import { EditorialImage } from '../components/EditorialImage';
import { PropertyCard } from '../components/PropertyCard';
import { WhatsAppButton } from '../components/WhatsAppButton';

export function ServicesPage() {
  usePageMeta(
    'Services & Properties | Johnget Luxury Homes — Ekpoma, Edo State',
    'Explore land and property sales, property management, real estate appraisals, development, and real estate investment services from Johnget Luxury Homes.'
  );

  const salesService = SERVICES[0];
  const managementService = SERVICES[1];
  const appraisalService = SERVICES[2];
  const developmentService = SERVICES[3];
  const investmentService = SERVICES[4];

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#F8F6F0] border-b border-[#173D32]/12 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium tracking-wider uppercase text-[#A6844E]">
              Our Services & Properties
            </p>
            <h1 className="font-serif text-[2.125rem] sm:text-5xl font-semibold text-[#173D32] leading-tight">
              Real Estate Services Tailored to Your Goals
            </h1>
            <p className="text-base sm:text-lg text-[#252A27]/85 leading-relaxed">
              From acquiring land and built properties to ongoing management,
              appraisals, development, and investment advisory, explore how
              Johnget Luxury Homes can assist you.
            </p>
          </div>

          {/* Quick section jump bar */}
          <nav
            aria-label="Service sections"
            className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-[#173D32]/12 flex overflow-x-auto sm:flex-wrap gap-2.5 sm:gap-x-8 sm:gap-y-3 pb-2 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0 text-sm"
          >
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="px-3.5 py-2 sm:p-0 bg-white sm:bg-transparent border border-[#173D32]/15 sm:border-0 rounded-sm text-[#173D32] hover:text-[#A6844E] font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <span className="text-[#A6844E] mr-1.5 tabular-nums">
                  {service.number}.
                </span>
                {service.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* SECTION A: LAND AND PROPERTY SALES */}
      <section
        id={salesService.id}
        className="bg-white py-16 sm:py-20 border-b border-[#173D32]/10 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2.5 text-xs font-medium text-[#A6844E]">
                <Map className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">Section {salesService.number}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#173D32] leading-tight">
                Land and Property Sales
              </h2>
              <p className="text-base text-[#252A27]/85 leading-relaxed">
                {salesService.fullDescription}
              </p>
            </div>

            <div className="lg:col-span-6 bg-[#F8F6F0] border border-[#173D32]/12 p-5 sm:p-8 space-y-4">
              <h3 className="font-serif text-2xl font-semibold text-[#173D32]">
                How We Assist Buyers & Sellers
              </h3>
              <ul className="space-y-2.5 text-sm text-[#252A27]/85 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A46D] font-semibold" aria-hidden="true">·</span>
                  <span>Direct consultations to understand your land or housing requirements.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A46D] font-semibold" aria-hidden="true">·</span>
                  <span>Coordinated site visits and physical inspections at convenient times.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#C5A46D] font-semibold" aria-hidden="true">·</span>
                  <span>Structured communication between buyers, sellers, and representatives.</span>
                </li>
              </ul>
              <div className="pt-2">
                <WhatsAppButton
                  label="Discuss Sales on WhatsApp"
                  message={salesService.whatsappPrompt}
                  className="w-full sm:w-auto"
                />
              </div>
            </div>
          </div>

          {/* Property Showcase Layout */}
          <div className="pt-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-medium tracking-wider uppercase text-[#A6844E]">
                  Property Showcase
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#173D32] mt-1">
                  Available Opportunities
                </h3>
              </div>
            </div>

            {CONFIRMED_PROPERTIES.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {CONFIRMED_PROPERTIES.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            ) : (
              <div className="bg-[#F8F6F0] border border-[#173D32]/15 p-6 sm:p-12 text-center max-w-3xl mx-auto space-y-5">
                <Building
                  className="w-8 h-8 text-[#173D32] mx-auto"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h4 className="font-serif text-2xl sm:text-3xl font-semibold text-[#173D32] leading-snug">
                  Looking for available lands or properties? Contact our team to
                  discuss current opportunities.
                </h4>
                <p className="text-sm sm:text-base text-[#252A27]/80 max-w-xl mx-auto leading-relaxed">
                  We share confirmed property options directly upon enquiry so you
                  receive accurate, up-to-date details tailored to your needs.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4">
                  <WhatsAppButton
                    label="Enquire on WhatsApp"
                    message={salesService.whatsappPrompt}
                    size="lg"
                    className="w-full sm:w-auto"
                  />
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-sm font-medium text-[#173D32] border border-[#173D32]/30 rounded-sm hover:border-[#173D32] hover:bg-white transition-colors sm:whitespace-nowrap shrink-0 w-full sm:w-auto"
                  >
                    <span>Send an Enquiry</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION B & SECTION C: PROPERTY MANAGEMENT + REAL ESTATE APPRAISALS */}
      <section className="bg-[#F8F6F0] py-16 sm:py-20 border-b border-[#173D32]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* SECTION B: PROPERTY MANAGEMENT */}
          <article
            id={managementService.id}
            className="bg-white border border-[#173D32]/12 p-5 sm:p-10 flex flex-col justify-between scroll-mt-24"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-xs font-medium text-[#A6844E]">
                <Building className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">Section {managementService.number}</span>
              </div>
              <h2 className="font-serif text-3xl font-semibold text-[#173D32]">
                Property Management
              </h2>
              <p className="text-base text-[#252A27]/85 leading-relaxed">
                {managementService.fullDescription}
              </p>
              <p className="text-sm text-[#252A27]/80 leading-relaxed">
                Whether you reside within Edo State or manage assets from
                abroad, our team welcomes enquiries from landlords seeking steady
                oversight, tenant liaison, and regular property updates.
              </p>
            </div>

            <div className="pt-6 sm:pt-8 mt-6 sm:mt-8 border-t border-[#173D32]/10">
              <WhatsAppButton
                label="Enquire About Management"
                message={managementService.whatsappPrompt}
                className="w-full sm:w-auto"
              />
            </div>
          </article>

          {/* SECTION C: REAL ESTATE APPRAISALS */}
          <article
            id={appraisalService.id}
            className="bg-white border border-[#173D32]/12 p-5 sm:p-10 flex flex-col justify-between scroll-mt-24"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-xs font-medium text-[#A6844E]">
                <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">Section {appraisalService.number}</span>
              </div>
              <h2 className="font-serif text-3xl font-semibold text-[#173D32]">
                Real Estate Appraisals
              </h2>
              <p className="text-base text-[#252A27]/85 leading-relaxed">
                {appraisalService.fullDescription}
              </p>
              <p className="text-sm text-[#252A27]/80 leading-relaxed">
                We examine location factors, physical condition, and comparable
                local demand to provide property owners and prospective buyers
                with clear, grounded value guidance.
              </p>
            </div>

            <div className="pt-6 sm:pt-8 mt-6 sm:mt-8 border-t border-[#173D32]/10">
              <WhatsAppButton
                label="Request an Appraisal"
                message={appraisalService.whatsappPrompt}
                className="w-full sm:w-auto"
              />
            </div>
          </article>
        </div>
      </section>

      {/* SECTION D: REAL ESTATE DEVELOPMENT */}
      <section
        id={developmentService.id}
        className="bg-white py-14 sm:py-20 border-b border-[#173D32]/10 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-2.5 text-xs font-medium text-[#A6844E]">
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">Section {developmentService.number}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#173D32] leading-tight">
                Real Estate Development
              </h2>
              <p className="text-base text-[#252A27]/85 leading-relaxed">
                {developmentService.fullDescription}
              </p>
              <p className="text-base text-[#252A27]/85 leading-relaxed">
                We collaborate with landowners and clients planning residential
                builds or property upgrades, focusing on functional layouts,
                durable finishes, and clear project communication.
              </p>
              <div className="pt-2">
                <WhatsAppButton
                  label="Discuss a Development Project"
                  message={developmentService.whatsappPrompt}
                  className="w-full sm:w-auto"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <EditorialImage
                src={BRAND_ASSETS.developmentProject}
                alt="Contemporary residential buildings demonstrating thoughtful real estate development"
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION E: REAL ESTATE INVESTMENT */}
      <section
        id={investmentService.id}
        className="bg-[#173D32] text-[#F8F6F0] py-14 sm:py-20 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <EditorialImage
                src={BRAND_ASSETS.heroLuxuryEstate}
                alt="Well-designed residential estate property reflecting long-term real estate value"
                aspectClass="aspect-[16/10]"
              />
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <div className="flex items-center gap-2.5 text-xs font-medium text-[#C5A46D]">
                <Landmark className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">Section {investmentService.number}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight">
                Real Estate Investment
              </h2>
              <p className="text-base text-[#F8F6F0]/85 leading-relaxed">
                {investmentService.fullDescription}
              </p>
              <p className="text-base text-[#F8F6F0]/85 leading-relaxed">
                Whether you are considering land banking or acquiring a
                residential asset in Ekpoma, our team takes time to walk you
                through suitable options and answer your questions clearly.
              </p>

              <div className="pt-3 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                <WhatsAppButton
                  label="Enquire About Investment"
                  message={investmentService.whatsappPrompt}
                  variant="gold"
                  size="lg"
                  className="w-full sm:w-auto"
                />
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] text-sm font-medium text-white border border-white/35 rounded-sm hover:border-white hover:bg-white/10 transition-colors sm:whitespace-nowrap shrink-0 w-full sm:w-auto"
                >
                  <span>Schedule a Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
