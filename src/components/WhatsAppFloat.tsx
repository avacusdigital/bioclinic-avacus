import React from 'react';
import { CLINIC_CONFIG } from '../config/clinic';
import { WhatsAppIcon } from './BrandIcons';

interface WhatsAppFloatProps {
  elevatedAboveBanner?: boolean;
}

export const WhatsAppFloat: React.FC<WhatsAppFloatProps> = ({
  elevatedAboveBanner = false,
}) => {
  return (
    <a
      href={CLINIC_CONFIG.contact.whatsappBaseUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Conversar pelo WhatsApp da ${CLINIC_CONFIG.name} (${CLINIC_CONFIG.contact.whatsappDisplay})`}
      className={`whatsapp-float-pulse group fixed right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white transition-all duration-300 hover:scale-105 hover:bg-[#1ebe5d] active:scale-95 sm:right-6 ${
        elevatedAboveBanner ? 'bottom-28 sm:bottom-24' : 'bottom-5 sm:bottom-6'
      }`}
    >
      <WhatsAppIcon className="h-7 w-7 transition-transform duration-300 group-hover:scale-110" />
      <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded-full border border-champagne-300/45 bg-plum-900/95 px-3.5 py-1.5 text-xs font-semibold text-champagne-50 opacity-0 shadow-atelier backdrop-blur-sm transition-all duration-200 group-hover:opacity-100 sm:inline-block">
        WhatsApp · {CLINIC_CONFIG.shortBrand}
      </span>
    </a>
  );
};
