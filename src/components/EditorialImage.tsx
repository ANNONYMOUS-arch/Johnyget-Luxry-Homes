import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  fit?: 'cover' | 'contain';
  className?: string;
  caption?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  fit = 'cover',
  className = '',
  caption,
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`w-full ${className}`}>
      <div
        className={`relative w-full overflow-hidden bg-[#ECE8DD] border border-[#173D32]/12 ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setHasError(true)}
            className={`w-full h-full ${
              fit === 'contain' ? 'object-contain' : 'object-cover'
            }`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#173D32]/10 via-[#F8F6F0] to-[#C5A46D]/15">
            <Building2 className="w-8 h-8 text-[#173D32]/70 mb-3" strokeWidth={1.5} />
            <p className="font-serif text-lg font-semibold text-[#173D32]">
              Johnget Luxury Homes
            </p>
            <p className="text-xs text-[#252A27]/70 mt-1 max-w-xs">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs text-[#252A27]/70 leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
