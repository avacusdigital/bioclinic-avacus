import React from 'react';
import { Building2, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { CLINIC_CONFIG, NAV_LINKS } from '../config/clinic';
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from './BrandIcons';
import { scrollToSectionId } from './Header';
import { LegalDocType } from './LegalAndCookies';

interface FooterProps {
  onOpenLegalDoc: (doc: LegalDocType) => void;
  onOpenCookiePreferences: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenLegalDoc,
  onOpenCookiePreferences,
}) => {
  const currentYear = new Date().getFullYear();

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToSectionId(id);
    window.history.replaceState(null, '', `#${id}`);
  };

  return (
    <footer className="relative bg-plum-800 text-champagne-100">
      <div aria-hidden="true" className="champagne-hairline h-[2px] w-full opacity-90" />

      <div className="mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6 sm:pb-12 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 lg:gap-8">
          {/* ÁREA ESQUERDA — IDENTIDADE MH CLINIC + LOGOTIPO OFICIAL */}
          <div className="md:col-span-4">
            <div className="inline-flex items-center gap-4">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-champagne-300/45 bg-plum-800 p-1 shadow-atelier sm:h-[86px] sm:w-[86px]">
                <img
                  src={CLINIC_CONFIG.logo.src}
                  alt={CLINIC_CONFIG.logo.alt}
                  width={86}
                  height={86}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-brand text-xs font-semibold uppercase tracking-[0.26em] text-champagne-200">
                  {CLINIC_CONFIG.shortBrand}
                </p>
                <p className="mt-0.5 font-display text-xl leading-tight text-champagne-50 sm:text-2xl">
                  {CLINIC_CONFIG.displayTitle}
                </p>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-champagne-300/90">
                  {CLINIC_CONFIG.contact.address.city} · {CLINIC_CONFIG.contact.address.state}
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-champagne-100/85">
              {CLINIC_CONFIG.specialty}.
            </p>

            {/* Dados Institucionais Verificados */}
            <div className="mt-4 space-y-1.5 text-xs text-champagne-100/80">
              <p className="flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-champagne-200" aria-hidden="true" />
                <span>{CLINIC_CONFIG.professional.registration}</span>
              </p>
              <p className="flex items-center gap-2">
                <Building2 className="h-3.5 w-3.5 shrink-0 text-champagne-200" aria-hidden="true" />
                <span>
                  {CLINIC_CONFIG.legalName} · CNPJ {CLINIC_CONFIG.cnpj}
                </span>
              </p>
            </div>

            {/* Redes Sociais Oficiais Verificadas */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={CLINIC_CONFIG.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram oficial da ${CLINIC_CONFIG.displayTitle} (${CLINIC_CONFIG.social.instagram.label})`}
                className="inline-flex items-center gap-2 rounded-full border border-champagne-300/45 bg-plum-900/60 px-3.5 py-2 text-xs font-medium text-champagne-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-champagne-200 hover:bg-champagne-200 hover:text-plum-900"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                <span>Instagram</span>
              </a>
              <a
                href={CLINIC_CONFIG.social.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`TikTok oficial da ${CLINIC_CONFIG.displayTitle} (${CLINIC_CONFIG.social.tiktok.label})`}
                className="inline-flex items-center gap-2 rounded-full border border-champagne-300/45 bg-plum-900/60 px-3.5 py-2 text-xs font-medium text-champagne-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-champagne-200 hover:bg-champagne-200 hover:text-plum-900"
              >
                <TikTokIcon className="h-3.5 w-3.5" />
                <span>TikTok</span>
              </a>
            </div>
          </div>

          {/* ÁREA CENTRAL — NAVEGAÇÃO EM COLUNA ÚNICA */}
          <div className="md:col-span-3 md:justify-self-center">
            <h3 className="font-display text-xl text-champagne-50">Navegação</h3>
            <div aria-hidden="true" className="mt-2 h-[1.5px] w-12 bg-champagne-300/75" />
            <nav aria-label="Navegação do rodapé" className="mt-4">
              <ul className="flex flex-col space-y-2 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => handleAnchorClick(e, link.id)}
                      className="inline-flex items-center gap-2 text-champagne-100/85 transition-all duration-200 hover:translate-x-1 hover:text-champagne-50"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 rounded-full bg-champagne-300/80"
                      />
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* ÁREA DIREITA — CONTATO E ENDEREÇO */}
          <div className="space-y-4 md:col-span-5">
            <div className="rounded-2xl border border-champagne-300/25 bg-plum-900/45 p-4">
              <h3 className="font-display text-lg text-champagne-50">Contato</h3>
              <div aria-hidden="true" className="mt-1.5 h-[1px] w-10 bg-champagne-300/65" />
              <ul className="mt-3 space-y-2 text-sm text-champagne-100/90">
                <li>
                  <a
                    href={CLINIC_CONFIG.contact.whatsappBaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 transition-colors hover:text-champagne-50"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366] transition-transform duration-300 group-hover:scale-110" />
                    <span>
                      <strong className="font-medium text-champagne-200">WhatsApp:</strong>{' '}
                      {CLINIC_CONFIG.contact.whatsappDisplay}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={CLINIC_CONFIG.contact.altPhoneHref}
                    className="group inline-flex items-center gap-2.5 transition-colors hover:text-champagne-50"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 text-champagne-300 transition-transform duration-300 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-medium text-champagne-200">Telefone:</strong>{' '}
                      {CLINIC_CONFIG.contact.altPhoneDisplay}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${CLINIC_CONFIG.contact.emailCommercial}`}
                    className="group inline-flex max-w-full items-center gap-2.5 transition-colors hover:text-champagne-50"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-champagne-300 transition-transform duration-300 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span className="break-words text-[12.5px] sm:text-[13px] lg:whitespace-nowrap">
                      <strong className="font-medium text-champagne-200">E-mail:</strong>{' '}
                      {CLINIC_CONFIG.contact.emailCommercial}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${CLINIC_CONFIG.contact.emailInstitutional}`}
                    className="group inline-flex max-w-full items-center gap-2.5 transition-colors hover:text-champagne-50"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-champagne-300/80 transition-transform duration-300 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span className="break-words text-[12.5px] sm:text-[13px] lg:whitespace-nowrap">
                      <strong className="font-medium text-champagne-200">Institucional:</strong>{' '}
                      {CLINIC_CONFIG.contact.emailInstitutional}
                    </span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-champagne-300/25 bg-plum-900/45 p-4">
              <h3 className="font-display text-lg text-champagne-50">Endereço</h3>
              <div aria-hidden="true" className="mt-1.5 h-[1px] w-10 bg-champagne-300/65" />
              <div className="mt-3 space-y-2 text-sm leading-relaxed text-champagne-100/90">
                <p className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-champagne-300"
                    aria-hidden="true"
                  />
                  <span>{CLINIC_CONFIG.contact.address.full}.</span>
                </p>
                <p className="text-xs text-champagne-200/80">
                  {CLINIC_CONFIG.schedule.publicHoursNotice}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Barra Inferior (com folga à direita para não sobrepor o botão flutuante do WhatsApp) */}
        <div className="mt-10 border-t border-champagne-300/25 pt-6 lg:pr-20">
          <div className="flex flex-col items-center justify-between gap-4 text-center text-xs text-champagne-200/85 lg:flex-row lg:text-left">
            <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
              <p>
                © {currentYear} {CLINIC_CONFIG.name}. Todos os direitos reservados.
              </p>
              <span aria-hidden="true" className="hidden text-champagne-300/55 sm:inline">
                ·
              </span>
              <p className="text-champagne-100/90">
                Desenvolvido por{' '}
                <a
                  href="https://avacusdigital.com.br"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold tracking-wide text-champagne-200 underline decoration-champagne-200/45 underline-offset-4 transition-colors hover:text-champagne-50 hover:decoration-champagne-50"
                >
                  Avacus Digital
                </a>
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
              <button
                type="button"
                onClick={() => onOpenLegalDoc('privacy')}
                className="transition-colors hover:text-champagne-50 hover:underline"
              >
                Política de Privacidade
              </button>
              <span aria-hidden="true" className="text-champagne-300/50">
                |
              </span>
              <button
                type="button"
                onClick={() => onOpenLegalDoc('cookies')}
                className="transition-colors hover:text-champagne-50 hover:underline"
              >
                Política de Cookies
              </button>
              <span aria-hidden="true" className="text-champagne-300/50">
                |
              </span>
              <button
                type="button"
                onClick={() => onOpenLegalDoc('terms')}
                className="transition-colors hover:text-champagne-50 hover:underline"
              >
                Termos de Uso
              </button>
              <span aria-hidden="true" className="text-champagne-300/50">
                |
              </span>
              <button
                type="button"
                onClick={onOpenCookiePreferences}
                className="text-champagne-200 transition-colors hover:text-champagne-50 hover:underline"
              >
                Preferências de Cookies
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
