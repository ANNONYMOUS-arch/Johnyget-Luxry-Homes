import { Link } from 'react-router-dom';
import { ArrowRight, Star, MapPin, Phone } from 'lucide-react';
import {
  BRAND_ASSETS,
  BUSINESS_INFO,
  SERVICES,
  buildWhatsAppUrl,
} from '../data/business';
import { usePageMeta } from '../hooks/usePageMeta';
import { EditorialImage } from '../components/EditorialImage';
import { WhatsAppButton } from '../components/WhatsAppButton';

const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Customer-Focused Service',
    description:
      'Every client enquiry is handled with attentiveness, respect for your budget, and practical guidance tailored to your goals.',
  },
  {
    number: '02',
    title: 'Professional Customer Communication',
    description:
      'We prioritize clear, timely updates across every stage of an inspection, appraisal, management engagement, or purchase.',
  },
  {
    number: '03',
    title: 'Real Estate Service Expertise',
    description:
      'Focused local familiarity across Ekpoma and Edo State covering sales, property management, appraisals, and development.',
  },
  {
    number: '04',
    title: 'Property Investment Opportunities',
    description:
      'Structured support for buyers and investors evaluating land and residential properties for long-term ownership.',
  },
  {
    number: '05',
    title: 'Property Management Support',
    description:
      'Dependable day-to-day oversight that helps property owners protect building condition and maintain orderly tenancy.',
  },
];

export function HomePage() {
  usePageMeta(
    'Johnget Luxury Homes | Real Estate Agency in Ekpoma, Edo State',
    'Johnget Luxury Homes provides land and property sales, property management, appraisals, development, and real estate investment services in Ekpoma, Edo State.'
  );

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#F8F6F0] border-b border-[#173D32]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5 sm:space-y-6">
              <p className="text-xs font-medium tracking-wider uppercase text-[#A6844E]">
                Real Estate Agency · Ekpoma, Edo State
              </p>

              <h1 className="font-serif text-[2.125rem] sm:text-5xl lg:text-[3.5rem] font-semibold text-[#173D32] leading-[1.08] tracking-tight">
                Find the Right Property. Build Your Future.
              </h1>

              <p className="text-base sm:text-lg text-[#252A27]/85 leading-relaxed max-w-xl">
                Johnget Luxury Homes provides real estate services covering property
                sales, land investment, property management, appraisals and real
                estate development.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 min-h-[48px] text-sm font-medium bg-[#173D32] text-white rounded-sm hover:bg-[#102B23] transition-colors duration-200 sm:whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173D32] focus-visible:ring-offset-2"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <WhatsAppButton
                  label="Contact Us"
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <EditorialImage
                src={BRAND_ASSETS.buyLandBuildWealth}
                alt="BUY LAND BUILD WEALTH — green plot of land, trees, and architectural building plans representing real estate investment vision"
                aspectClass="aspect-[4/3]"
                priority
                caption="Promotional visual illustrating land ownership and long-term property development."
              />
            </div>
          </div>

          {/* Full-width trust strip below hero split */}
          <div className="mt-12 pt-8 border-t border-[#173D32]/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            <div>
              <p className="text-xs text-[#252A27]/60">Location</p>
              <p className="font-medium text-[#173D32] mt-1">
                {BUSINESS_INFO.shortAddress}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#252A27]/60">Direct Telephone</p>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="font-medium text-[#173D32] mt-1 inline-block hover:underline tabular-nums"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
            <div>
              <p className="text-xs text-[#252A27]/60">Core Practice</p>
              <p className="font-medium text-[#173D32] mt-1">
                Sales · Management · Appraisals
              </p>
            </div>
            <div>
              <p className="text-xs text-[#252A27]/60">Google Business Rating</p>
              <p className="font-medium text-[#173D32] mt-1 tabular-nums">
                {BUSINESS_INFO.googleRating} / 5 ({BUSINESS_INFO.googleReviewCount} reviews)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="bg-white py-16 sm:py-20 lg:py-24 border-b border-[#173D32]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <EditorialImage
                src={BRAND_ASSETS.heroLuxuryEstate}
                alt="Contemporary residential architecture at golden hour representing quality real estate standards"
                aspectClass="aspect-[16/10]"
              />
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <p className="text-xs font-medium tracking-wider uppercase text-[#A6844E]">
                Welcome to Johnget Luxury Homes
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#173D32] leading-tight">
                Dependable Real Estate Guidance in Ekpoma, Edo State
              </h2>
              <p className="text-base text-[#252A27]/85 leading-relaxed">
                Acquiring land, managing an existing building, or planning a
                residential project calls for clear communication and practical
                local understanding. Based on Ihumudumu Road in Ekpoma, Johnget
                Luxury Homes serves homeowners, landlords, and prospective
                buyers with attentive, straightforward real estate services.
              </p>
              <p className="text-base text-[#252A27]/85 leading-relaxed">
                Whether you are exploring land and property sales, seeking
                dedicated property management, requesting an appraisal, or
                discussing development and investment plans, our team works with
                you directly from first enquiry onward.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#173D32] border-b border-[#C5A46D] pb-1 hover:text-[#102B23] transition-colors"
                >
                  <span>Learn more about our agency</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="bg-[#F8F6F0] py-16 sm:py-20 lg:py-24 border-b border-[#173D32]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium tracking-wider uppercase text-[#A6844E]">
                Our Services
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#173D32] leading-tight">
                Comprehensive Property & Real Estate Solutions
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#173D32] hover:text-[#102B23] underline underline-offset-4 decoration-[#C5A46D] whitespace-nowrap shrink-0"
            >
              <span>View all services & property enquiries</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
            {SERVICES.map((service, index) => {
              const spanClass = index < 2 ? 'md:col-span-3' : 'md:col-span-2';
              return (
                <article
                  key={service.id}
                  className={`${spanClass} bg-white border border-[#173D32]/12 p-5 sm:p-8 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5`}
                >
                  <div>
                    <p className="text-xs font-medium text-[#A6844E] tabular-nums mb-3">
                      {service.number}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-[#173D32] leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-[#252A27]/80 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#173D32]/10 flex items-center justify-between gap-4">
                    <Link
                      to={`/services#${service.id}`}
                      className="py-1.5 text-sm font-medium text-[#173D32] hover:underline underline-offset-4"
                    >
                      Service details
                    </Link>
                    <a
                      href={buildWhatsAppUrl(service.whatsappPrompt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-1.5 text-xs font-medium text-[#173D32]/85 hover:text-[#173D32] inline-flex items-center gap-1"
                    >
                      <span>Enquire</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Johnget Luxury Homes */}
      <section className="bg-[#173D32] text-[#F8F6F0] py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-xs font-medium tracking-wider uppercase text-[#C5A46D]">
                Why Choose Us
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight">
                Why Choose Johnget Luxury Homes?
              </h2>
              <p className="text-sm sm:text-base text-[#F8F6F0]/80 leading-relaxed">
                Our practice is built around direct communication, attentive
                client service, and practical real estate support in Ekpoma and
                across Edo State.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-white/15 border-t border-b border-white/15">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div
                  key={item.number}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-1 text-xs font-medium text-[#C5A46D] tabular-nums">
                    {item.number}
                  </span>
                  <h3 className="sm:col-span-5 font-serif text-xl sm:text-2xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="sm:col-span-6 text-sm text-[#F8F6F0]/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section (Supplied Google Business Listing Rating Only) */}
      <section className="bg-white py-12 sm:py-20 border-b border-[#173D32]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F8F6F0] border border-[#173D32]/12 p-6 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-medium tracking-wider uppercase text-[#A6844E]">
                Client Feedback
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#173D32] leading-tight">
                Rated {BUSINESS_INFO.googleRating} Out of 5 on Google
              </h2>
              <p className="text-base text-[#252A27]/85 leading-relaxed max-w-2xl">
                Our supplied Google Business listing reflects a{' '}
                <strong className="font-semibold text-[#173D32] tabular-nums">
                  {BUSINESS_INFO.googleRating}/5
                </strong>{' '}
                rating from{' '}
                <strong className="font-semibold text-[#173D32] tabular-nums">
                  {BUSINESS_INFO.googleReviewCount} reviews
                </strong>
                . We remain committed to earning every client&apos;s trust through
                responsive service and clear communication.
              </p>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-[#173D32]/12 lg:pl-10 flex flex-col sm:flex-row lg:flex-col items-start gap-4">
              <div>
                <div className="flex items-center gap-1.5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-[#C5A46D] text-[#C5A46D]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="font-serif text-4xl font-semibold text-[#173D32] mt-3 tabular-nums">
                  {BUSINESS_INFO.googleRating} / 5.0
                </p>
                <p className="text-xs text-[#252A27]/70 mt-1 tabular-nums">
                  {BUSINESS_INFO.googleReviewCount} reviews · Supplied Google Business listing
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call-to-action Section */}
      <section className="bg-[#F8F6F0] py-14 sm:py-20 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="text-xs font-medium tracking-wider uppercase text-[#A6844E]">
            Speak With Our Team
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#173D32] leading-tight">
            Ready to Explore Your Next Property Opportunity?
          </h2>
          <p className="text-base text-[#252A27]/80 leading-relaxed max-w-2xl mx-auto">
            Reach out directly on WhatsApp or visit our office on Ihumudumu Road,
            Ekpoma to discuss land purchases, property sales, management,
            appraisals, or development plans.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <WhatsAppButton
              label="Chat With Us"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            />
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 min-h-[48px] text-sm font-medium text-[#173D32] border border-[#173D32]/35 rounded-sm hover:border-[#173D32] hover:bg-[#173D32]/5 transition-colors whitespace-nowrap shrink-0 w-full sm:w-auto"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>

          <p className="pt-2 flex items-start sm:items-center justify-center gap-2 text-xs text-[#252A27]/70">
            <MapPin className="w-3.5 h-3.5 text-[#C5A46D] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            <span>{BUSINESS_INFO.address}</span>
          </p>
        </div>
      </section>
    </div>
  );
}
