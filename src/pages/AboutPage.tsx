import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { BRAND_ASSETS, BUSINESS_INFO } from '../data/business';
import { usePageMeta } from '../hooks/usePageMeta';
import { EditorialImage } from '../components/EditorialImage';
import { WhatsAppButton } from '../components/WhatsAppButton';

const PILLARS = [
  {
    number: '01',
    title: 'Property Sales & Investment Guidance',
    description:
      'We help clients identify suitable land and property opportunities, offering straightforward information and structured support from initial enquiry through site inspection.',
  },
  {
    number: '02',
    title: 'Attentive Property Management',
    description:
      'For property owners and landlords, our team provides reliable oversight focused on preserving asset condition and supporting clear landlord-tenant coordination.',
  },
  {
    number: '03',
    title: 'Appraisals & Development Support',
    description:
      'Whether assessing the value of an existing property or planning new residential development, we deliver practical advice grounded in local market knowledge.',
  },
  {
    number: '04',
    title: 'Commitment to Customer Service',
    description:
      'We believe trust in real estate begins with clear, respectful communication. Every call, message, and office visit receives dedicated attention from our team.',
  },
];

export function AboutPage() {
  usePageMeta(
    'About Us | Johnget Luxury Homes — Ekpoma, Edo State',
    'Learn about Johnget Luxury Homes, a real estate agency in Ekpoma, Edo State offering property sales, investment, management, appraisals, and development.'
  );

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#F8F6F0] border-b border-[#173D32]/12 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium tracking-wider uppercase text-[#A6844E]">
              About Johnget Luxury Homes
            </p>
            <h1 className="font-serif text-[2.125rem] sm:text-5xl font-semibold text-[#173D32] leading-tight">
              A Real Estate Agency Built on Clear Guidance and Client Trust
            </h1>
            <p className="text-base sm:text-lg text-[#252A27]/85 leading-relaxed">
              Johnget Luxury Homes is a real estate agency located in Ekpoma, Edo
              State, Nigeria, dedicated to helping individuals, families, and
              investors navigate land acquisition, property sales, management,
              appraisals, and development.
            </p>
          </div>
        </div>
      </section>

      {/* Main Company Overview */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#173D32]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <EditorialImage
                src={BRAND_ASSETS.aboutAdvisoryOffice}
                alt="Real estate consultation table with architectural floor plans and natural light"
                aspectClass="aspect-[4/3]"
                priority
              />
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-medium tracking-wider uppercase text-[#A6844E]">
                Our Focus
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#173D32] leading-tight">
                Practical Real Estate Services Across Every Stage of Ownership
              </h2>
              <p className="text-base text-[#252A27]/85 leading-relaxed">
                Real estate decisions carry lasting personal and financial
                significance. At Johnget Luxury Homes, our focus is helping
                clients move forward with clarity—whether buying a plot of land,
                purchasing a home, engaging a dependable property manager, or
                planning a development project.
              </p>
              <p className="text-base text-[#252A27]/85 leading-relaxed">
                From our office at No. 64 Ihumudumu Road, beside Redeemed Church
                in Ekpoma, we welcome in-person consultations alongside direct
                telephone and WhatsApp communication for clients both locally and
                in the diaspora.
              </p>

              <div className="pt-3 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4">
                <WhatsAppButton
                  label="Speak With Us on WhatsApp"
                  className="w-full sm:w-auto"
                />
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center sm:justify-start gap-2 py-2 text-sm font-medium text-[#173D32] border-b border-[#C5A46D] hover:text-[#102B23]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Practice Pillars */}
      <section className="bg-[#F8F6F0] py-16 sm:py-20 border-b border-[#173D32]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-medium tracking-wider uppercase text-[#A6844E]">
              How We Work
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#173D32] leading-tight">
              Focused Expertise and Dedicated Customer Care
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PILLARS.map((pillar) => (
              <article
                key={pillar.number}
                className="bg-white border border-[#173D32]/12 p-5 sm:p-8 space-y-3"
              >
                <p className="text-xs font-medium text-[#A6844E] tabular-nums">
                  {pillar.number}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#173D32]">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-base text-[#252A27]/80 leading-relaxed">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Development & Office Invitation */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-medium tracking-wider uppercase text-[#A6844E]">
                Visit Our Office
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#173D32] leading-tight">
                Rooted in Ekpoma, Serving Your Property Goals
              </h2>
              <p className="text-base text-[#252A27]/85 leading-relaxed">
                With a 5.0 out of 5 rating from 19 reviews on our supplied
                Google Business listing, we value every relationship we build
                with buyers, landowners, and tenants.
              </p>

              <div className="pt-2 space-y-3 text-sm text-[#252A27]/85">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 shrink-0 mt-1 text-[#C5A46D]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.address}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-medium text-[#173D32] hover:underline tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </p>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-medium bg-[#173D32] text-white rounded-sm hover:bg-[#102B23] transition-colors sm:whitespace-nowrap shrink-0 w-full sm:w-auto"
                >
                  <span>Contact Our Office</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <WhatsAppButton
                  label="Chat on WhatsApp"
                  variant="outline"
                  className="w-full sm:w-auto"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <EditorialImage
                src={BRAND_ASSETS.developmentProject}
                alt="Modern residential street development showing clean contemporary Nigerian residential architecture"
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
