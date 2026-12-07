import { MapPin } from 'lucide-react';
import { PropertyListing } from '../data/business';
import { EditorialImage } from './EditorialImage';
import { WhatsAppButton } from './WhatsAppButton';

interface PropertyCardProps {
  property: PropertyListing;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const enquiryMessage = `Hello Johnget Luxury Homes. I would like to enquire about "${property.title}" (${property.type}) at ${property.location}. Please share more details.`;

  return (
    <article className="bg-white border border-[#173D32]/12 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5">
      <div>
        <EditorialImage
          src={property.image}
          alt={property.title}
          aspectClass="aspect-[4/3]"
        />
        <div className="p-6">
          <div className="flex items-center gap-2 text-xs text-[#252A27]/65 mb-2">
            <span>{property.type}</span>
            {property.availability && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#173D32] font-medium">{property.availability}</span>
              </>
            )}
          </div>

          <h3 className="font-serif text-2xl font-semibold text-[#173D32] leading-snug">
            {property.title}
          </h3>

          <p className="mt-2 flex items-start gap-1.5 text-sm text-[#252A27]/75">
            <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#C5A46D]" aria-hidden="true" />
            <span>{property.location}</span>
          </p>

          <p className="mt-3 text-sm text-[#252A27]/80 leading-relaxed">
            {property.description}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-4 border-t border-[#173D32]/10 flex flex-wrap items-center justify-between gap-4">
        {property.price ? (
          <div>
            <span className="block text-xs text-[#252A27]/60">Price</span>
            <span className="font-serif text-xl font-semibold text-[#173D32] tabular-nums">
              {property.price}
            </span>
          </div>
        ) : (
          <span className="text-xs text-[#252A27]/65">Enquire for current details</span>
        )}

        <WhatsAppButton label="Enquire on WhatsApp" message={enquiryMessage} />
      </div>
    </article>
  );
}
