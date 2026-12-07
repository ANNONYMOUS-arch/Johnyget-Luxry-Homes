import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/business';

interface WhatsAppButtonProps {
  label?: string;
  message?: string;
  variant?: 'primary' | 'gold' | 'outline' | 'dark-outline';
  size?: 'md' | 'lg';
  className?: string;
}

export function WhatsAppButton({
  label = 'Chat on WhatsApp',
  message,
  variant = 'primary',
  size = 'md',
  className = '',
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(message);

  const variantClasses: Record<NonNullable<WhatsAppButtonProps['variant']>, string> = {
    primary:
      'bg-[#173D32] text-white border border-[#173D32] hover:bg-[#102B23] focus-visible:ring-[#173D32]',
    gold:
      'bg-[#C5A46D] text-[#173D32] border border-[#C5A46D] hover:bg-[#B5925A] focus-visible:ring-[#C5A46D]',
    outline:
      'bg-transparent text-[#173D32] border border-[#173D32]/35 hover:border-[#173D32] hover:bg-[#173D32]/5 focus-visible:ring-[#173D32]',
    'dark-outline':
      'bg-transparent text-white border border-white/40 hover:border-white hover:bg-white/10 focus-visible:ring-white',
  };

  const sizeClasses =
    size === 'lg'
      ? 'px-5 sm:px-7 py-3.5 text-sm font-medium min-h-[48px]'
      : 'px-4 sm:px-5 py-2.5 text-sm font-medium min-h-[44px]';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 text-center sm:whitespace-nowrap shrink-0 rounded-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${variantClasses[variant]} ${sizeClasses} ${className}`}
    >
      <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
