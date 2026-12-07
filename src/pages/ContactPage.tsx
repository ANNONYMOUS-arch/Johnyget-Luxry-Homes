import { FormEvent, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  BRAND_ASSETS,
  BUSINESS_INFO,
  SERVICES,
  buildWhatsAppUrl,
} from '../data/business';
import { usePageMeta } from '../hooks/usePageMeta';
import { WhatsAppButton } from '../components/WhatsAppButton';

interface FormState {
  fullName: string;
  phoneNumber: string;
  email: string;
  service: string;
  propertyLocation: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phoneNumber?: string;
  email?: string;
  service?: string;
  message?: string;
}

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'General Real Estate Enquiry',
];

export function ContactPage() {
  usePageMeta(
    'Contact Us | Johnget Luxury Homes — Ekpoma, Edo State',
    'Contact Johnget Luxury Homes at No. 64 Ihumudumu Road, Ekpoma, Edo State. Call 0903 279 1316 or send your property enquiry directly via WhatsApp.'
  );

  const [formData, setFormData] = useState<FormState>({
    fullName: '',
    phoneNumber: '',
    email: '',
    service: SERVICES[0].title,
    propertyLocation: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedWhatsApp, setPreparedWhatsApp] = useState<{
    url: string;
    text: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const digitsOnly = formData.phoneNumber.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phoneNumber = 'Please enter a valid phone number.';
    }

    if (formData.email.trim()) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(formData.email.trim())) {
        nextErrors.email = 'Please enter a valid email address or leave it blank.';
      }
    }

    if (!formData.service.trim()) {
      nextErrors.service = 'Please select a service of interest.';
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a brief message (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const lines = [
      'Hello Johnget Luxury Homes,',
      '',
      'I would like to make an enquiry with the following details:',
      `Full Name: ${formData.fullName.trim()}`,
      `Phone Number: ${formData.phoneNumber.trim()}`,
    ];

    if (formData.email.trim()) {
      lines.push(`Email Address: ${formData.email.trim()}`);
    }

    lines.push(`Service of Interest: ${formData.service.trim()}`);

    if (formData.propertyLocation.trim()) {
      lines.push(`Property Location: ${formData.propertyLocation.trim()}`);
    }

    lines.push(`Message: ${formData.message.trim()}`);

    const formattedMessage = lines.join('\n');
    const url = buildWhatsAppUrl(formattedMessage);

    setPreparedWhatsApp({ url, text: formattedMessage });
    setCopied(false);

    // Open WhatsApp safely via a temporary anchor click so standard browsers launch it cleanly
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyMessage = async () => {
    if (!preparedWhatsApp) return;
    try {
      await navigator.clipboard.writeText(preparedWhatsApp.text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#F8F6F0] border-b border-[#173D32]/12 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium tracking-wider uppercase text-[#A6844E]">
              Contact Us
            </p>
            <h1 className="font-serif text-[2.125rem] sm:text-5xl font-semibold text-[#173D32] leading-tight">
              Get in Touch With Johnget Luxury Homes
            </h1>
            <p className="text-base sm:text-lg text-[#252A27]/85 leading-relaxed">
              Visit our office in Ekpoma, call us directly, or complete the
              enquiry form below to send your message straight to our team on
              WhatsApp.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Details + Enquiry Form */}
      <section className="bg-white py-12 sm:py-20 border-b border-[#173D32]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Direct Details & Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#F8F6F0] border border-[#173D32]/12 p-5 sm:p-8 space-y-6">
              <div className="space-y-3">
                <img
                  src={BRAND_ASSETS.logo}
                  alt={BUSINESS_INFO.name}
                  referrerPolicy="no-referrer"
                  className="h-14 w-auto object-contain rounded-sm border border-[#173D32]/15"
                />
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#173D32]">
                    {BUSINESS_INFO.name}
                  </h2>
                  <p className="text-sm text-[#A6844E] mt-1">
                    {BUSINESS_INFO.category}
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm text-[#252A27]/85 leading-relaxed">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 shrink-0 mt-0.5 text-[#173D32]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[#252A27]/60 mb-0.5">Office Address</p>
                    <p>{BUSINESS_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="w-5 h-5 shrink-0 mt-0.5 text-[#173D32]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[#252A27]/60 mb-0.5">Telephone</p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="font-medium text-[#173D32] hover:underline tabular-nums"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle
                    className="w-5 h-5 shrink-0 mt-0.5 text-[#173D32]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[#252A27]/60 mb-0.5">WhatsApp</p>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#173D32] hover:underline break-all"
                    >
                      {BUSINESS_INFO.whatsappBaseUrl}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-col gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 min-h-[48px] text-sm font-medium bg-[#173D32] text-white rounded-sm hover:bg-[#102B23] transition-colors text-center"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>

                <WhatsAppButton
                  label="Chat on WhatsApp"
                  variant="outline"
                  className="w-full min-h-[48px]"
                />

                <a
                  href={BUSINESS_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 min-h-[48px] text-sm font-medium text-[#173D32] border border-[#173D32]/25 rounded-sm hover:border-[#173D32] hover:bg-white transition-colors text-center"
                >
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Get Google Maps Directions</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Map Embed */}
            <div className="border border-[#173D32]/12 bg-[#F8F6F0]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <iframe
                  title="Map showing Johnget Luxury Homes on Ihumudumu Road, Ekpoma, Edo State"
                  src={BUSINESS_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                  allowFullScreen
                />
              </div>
              <div className="p-4 border-t border-[#173D32]/12 flex items-center justify-between gap-4 text-xs text-[#252A27]/75">
                <span>Ihumudumu Road, Ekpoma 310101</span>
                <a
                  href={BUSINESS_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#173D32] hover:underline whitespace-nowrap"
                >
                  Open in Maps
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Customer Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#173D32]/15 p-5 sm:p-10">
              <div className="space-y-2 mb-8">
                <p className="text-xs font-medium tracking-wider uppercase text-[#A6844E]">
                  WhatsApp Enquiry Form
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#173D32]">
                  Send Your Enquiry Directly via WhatsApp
                </h2>
                <p className="text-sm text-[#252A27]/75 leading-relaxed">
                  Complete the fields below and submit to prepare your formatted
                  enquiry message for our WhatsApp desk.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5 sm:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-medium text-[#173D32] mb-2"
                    >
                      Full Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => {
                        setFormData({ ...formData, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                      }}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 text-base sm:text-sm bg-[#F8F6F0]/60 border border-[#173D32]/25 rounded-sm text-[#252A27] focus:outline-none focus:border-[#173D32] focus:bg-white"
                    />
                    {errors.fullName && (
                      <p id="fullName-error" className="mt-1.5 text-xs text-red-700 font-medium">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phoneNumber"
                      className="block text-sm font-medium text-[#173D32] mb-2"
                    >
                      Phone Number <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="phoneNumber"
                      name="phoneNumber"
                      type="tel"
                      required
                      value={formData.phoneNumber}
                      onChange={(e) => {
                        setFormData({ ...formData, phoneNumber: e.target.value });
                        if (errors.phoneNumber) setErrors({ ...errors, phoneNumber: undefined });
                      }}
                      aria-invalid={Boolean(errors.phoneNumber)}
                      aria-describedby={errors.phoneNumber ? 'phoneNumber-error' : undefined}
                      placeholder="e.g. 0903 279 1316"
                      className="w-full px-4 py-3 text-base sm:text-sm bg-[#F8F6F0]/60 border border-[#173D32]/25 rounded-sm text-[#252A27] focus:outline-none focus:border-[#173D32] focus:bg-white"
                    />
                    {errors.phoneNumber && (
                      <p id="phoneNumber-error" className="mt-1.5 text-xs text-red-700 font-medium">
                        {errors.phoneNumber}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-[#173D32] mb-2"
                    >
                      Email Address <span className="text-xs font-normal text-[#252A27]/60">(Optional)</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 text-base sm:text-sm bg-[#F8F6F0]/60 border border-[#173D32]/25 rounded-sm text-[#252A27] focus:outline-none focus:border-[#173D32] focus:bg-white"
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1.5 text-xs text-red-700 font-medium">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="block text-sm font-medium text-[#173D32] mb-2"
                    >
                      Service of Interest <span aria-hidden="true">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={(e) => {
                        setFormData({ ...formData, service: e.target.value });
                        if (errors.service) setErrors({ ...errors, service: undefined });
                      }}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'service-error' : undefined}
                      className="w-full px-4 py-3 text-base sm:text-sm bg-[#F8F6F0]/60 border border-[#173D32]/25 rounded-sm text-[#252A27] focus:outline-none focus:border-[#173D32] focus:bg-white"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p id="service-error" className="mt-1.5 text-xs text-red-700 font-medium">
                        {errors.service}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="propertyLocation"
                    className="block text-sm font-medium text-[#173D32] mb-2"
                  >
                    Property Location <span className="text-xs font-normal text-[#252A27]/60">(Optional)</span>
                  </label>
                  <input
                    id="propertyLocation"
                    name="propertyLocation"
                    type="text"
                    value={formData.propertyLocation}
                    onChange={(e) =>
                      setFormData({ ...formData, propertyLocation: e.target.value })
                    }
                    placeholder="Preferred area or property address"
                    className="w-full px-4 py-3 text-base sm:text-sm bg-[#F8F6F0]/60 border border-[#173D32]/25 rounded-sm text-[#252A27] focus:outline-none focus:border-[#173D32] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-[#173D32] mb-2"
                  >
                    Message <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    placeholder="Share details of your enquiry, preferred timeline, or questions for our team..."
                    className="w-full px-4 py-3 text-base sm:text-sm bg-[#F8F6F0]/60 border border-[#173D32]/25 rounded-sm text-[#252A27] focus:outline-none focus:border-[#173D32] focus:bg-white resize-y"
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-1.5 text-xs text-red-700 font-medium">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[48px] text-sm font-medium bg-[#173D32] text-white rounded-sm hover:bg-[#102B23] transition-colors cursor-pointer sm:whitespace-nowrap shrink-0 w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173D32] focus-visible:ring-offset-2"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Continue to WhatsApp</span>
                  </button>
                  <p className="text-xs text-[#252A27]/65">
                    Opens WhatsApp with your formatted enquiry addressed to{' '}
                    <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>.
                  </p>
                </div>
              </form>

              {/* Prepared WhatsApp Preview & Direct Link */}
              {preparedWhatsApp && (
                <div
                  role="status"
                  className="mt-8 bg-[#F8F6F0] border border-[#173D32]/20 p-6 space-y-4"
                >
                  <div className="space-y-1">
                    <h3 className="font-serif text-xl font-semibold text-[#173D32]">
                      WhatsApp Enquiry Ready
                    </h3>
                    <p className="text-xs text-[#252A27]/75">
                      Your message has been formatted for WhatsApp. If WhatsApp did
                      not open automatically, use the button below.
                    </p>
                  </div>

                  <pre className="whitespace-pre-wrap text-xs bg-white border border-[#173D32]/12 p-4 text-[#252A27] font-sans leading-relaxed">
                    {preparedWhatsApp.text}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={preparedWhatsApp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#173D32] text-white rounded-sm hover:bg-[#102B23] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Open in WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#173D32] border border-[#173D32]/30 rounded-sm hover:bg-white transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
