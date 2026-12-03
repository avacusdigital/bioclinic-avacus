import React from 'react';
import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from './BrandIcons';
import { Reveal } from './Reveal';

export const ContactSection: React.FC = () => {
  return (
    <section
      id="contato"
      aria-labelledby="contato-heading"
      className="relative scroll-mt-[68px] bg-silk py-12 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <div className="mb-7 max-w-2xl">
            <span className="font-brand text-[11px] font-semibold uppercase tracking-[0.26em] text-champagne-600">
              Atendimento &amp; Localização
            </span>
            <h2
              id="contato-heading"
              className="mt-1.5 font-display text-3xl font-normal text-plum-800 sm:text-4xl lg:text-[2.75rem]"
            >
              Contato
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">
              Entre em contato pelos canais oficiais da {CLINIC_CONFIG.name} em{' '}
              {CLINIC_CONFIG.contact.address.city} - {CLINIC_CONFIG.contact.address.state}.
            </p>
          </div>
        </Reveal>

        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          {/* Lado Esquerdo — Canais Oficiais Separados */}
          <Reveal direction="left" className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-champagne-400/45 bg-alabaster p-5 shadow-card-mh sm:p-6">
              <div className="space-y-3">
                {/* WhatsApp Principal */}
                <a
                  href={CLINIC_CONFIG.contact.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-champagne-300/45 bg-silk/55 p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-plum-800/45 hover:bg-silk hover:shadow-soft-gold"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-plum-800 text-champagne-50 transition-all duration-300 group-hover:scale-105">
                    <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne-600">
                      WhatsApp Principal
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-plum-800 sm:text-base">
                      {CLINIC_CONFIG.contact.whatsappDisplay}
                    </p>
                  </div>
                </a>

                {/* Telefone Alternativo (separado, não configurado como WhatsApp) */}
                <a
                  href={CLINIC_CONFIG.contact.altPhoneHref}
                  className="group flex items-center gap-4 rounded-2xl border border-champagne-300/45 bg-silk/55 p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-plum-800/45 hover:bg-silk hover:shadow-soft-gold"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-champagne-100 text-plum-800 transition-all duration-300 group-hover:bg-plum-800 group-hover:text-champagne-50">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne-600">
                      Telefone Alternativo (Ligação)
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-plum-800 sm:text-base">
                      {CLINIC_CONFIG.contact.altPhoneDisplay}
                    </p>
                  </div>
                </a>

                {/* E-mail Comercial Principal */}
                <a
                  href={`mailto:${CLINIC_CONFIG.contact.emailCommercial}`}
                  className="group flex items-center gap-4 rounded-2xl border border-champagne-300/45 bg-silk/55 p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-plum-800/45 hover:bg-silk hover:shadow-soft-gold"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-champagne-100 text-plum-800 transition-all duration-300 group-hover:bg-plum-800 group-hover:text-champagne-50">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 overflow-x-auto no-scrollbar">
                    <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne-600">
                      E-mail Principal
                    </p>
                    <p className="mt-0.5 whitespace-nowrap text-[13px] font-semibold text-plum-800 sm:text-sm">
                      {CLINIC_CONFIG.contact.emailCommercial}
                    </p>
                  </div>
                </a>

                {/* E-mail Institucional Complementar */}
                <a
                  href={`mailto:${CLINIC_CONFIG.contact.emailInstitutional}`}
                  className="group flex items-center gap-4 rounded-2xl border border-champagne-300/45 bg-silk/55 p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-plum-800/45 hover:bg-silk hover:shadow-soft-gold"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-champagne-100 text-plum-800 transition-all duration-300 group-hover:bg-plum-800 group-hover:text-champagne-50">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 overflow-x-auto no-scrollbar">
                    <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne-600">
                      E-mail Institucional
                    </p>
                    <p className="mt-0.5 whitespace-nowrap text-[13px] font-semibold text-plum-800 sm:text-sm">
                      {CLINIC_CONFIG.contact.emailInstitutional}
                    </p>
                  </div>
                </a>

                {/* Endereço */}
                <div className="flex items-start gap-4 rounded-2xl border border-champagne-300/45 bg-silk/55 p-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-champagne-100 text-plum-800">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne-600">
                      Endereço
                    </p>
                    <address className="mt-0.5 not-italic text-[13px] leading-relaxed text-ink/85 sm:text-sm">
                      {CLINIC_CONFIG.contact.address.full}
                    </address>
                  </div>
                </div>
              </div>

              {/* Horários + Redes Sociais Oficiais */}
              <div className="mt-4 space-y-3">
                <div className="rounded-2xl border border-champagne-400/40 bg-champagne-50 p-4">
                  <div className="flex items-center gap-2 font-brand text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne-600">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Horários de Atendimento</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink/85 sm:text-[13px]">
                    {CLINIC_CONFIG.schedule.publicHoursNotice}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-champagne-300/40 bg-silk/70 px-4 py-3">
                  <span className="font-brand text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne-600">
                    Redes Oficiais
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={CLINIC_CONFIG.social.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-champagne-400/60 bg-alabaster px-3 py-1.5 text-xs font-semibold text-plum-800 transition-colors hover:bg-plum-800 hover:text-champagne-50"
                    >
                      <InstagramIcon className="h-3.5 w-3.5" />
                      <span>{CLINIC_CONFIG.social.instagram.label}</span>
                    </a>
                    <a
                      href={CLINIC_CONFIG.social.tiktok.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-champagne-400/60 bg-alabaster px-3 py-1.5 text-xs font-semibold text-plum-800 transition-colors hover:bg-plum-800 hover:text-champagne-50"
                    >
                      <TikTokIcon className="h-3.5 w-3.5" />
                      <span>{CLINIC_CONFIG.social.tiktok.label}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Lado Direito — Mapa Real do Google Maps */}
          <Reveal direction="right" delayMs={70} className="lg:col-span-6 lg:self-stretch">
            <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-champagne-400/45 bg-alabaster shadow-card-mh transition-all duration-300 hover:border-champagne-500 hover:shadow-card-mh-hover">
              <div className="relative min-h-[290px] flex-1 overflow-hidden bg-sand/60 sm:min-h-[340px]">
                <iframe
                  title={`Localização da ${CLINIC_CONFIG.name} no Google Maps`}
                  src={CLINIC_CONFIG.contact.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="h-full min-h-[290px] w-full border-0 sm:min-h-[340px]"
                />
                <a
                  href={CLINIC_CONFIG.contact.mapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Abrir ${CLINIC_CONFIG.name} diretamente no Google Maps`}
                  className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-champagne-300/70 bg-plum-900/92 px-3.5 py-1.5 text-[11px] font-semibold text-champagne-50 shadow-atelier backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-plum-800"
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-champagne-200" aria-hidden="true" />
                  <span>{CLINIC_CONFIG.displayTitle} · {CLINIC_CONFIG.shortBrand}</span>
                  <ExternalLink className="h-3 w-3 shrink-0 opacity-85" aria-hidden="true" />
                </a>
              </div>

              <div className="flex flex-col items-start justify-between gap-3 border-t border-champagne-300/35 bg-alabaster px-5 py-4 sm:flex-row sm:items-center">
                <p className="text-xs leading-relaxed text-ink/80">
                  <strong className="font-semibold text-plum-800">
                    {CLINIC_CONFIG.contact.address.building}
                  </strong>{' '}
                  — {CLINIC_CONFIG.contact.address.street}, {CLINIC_CONFIG.contact.address.complement}
                  , {CLINIC_CONFIG.contact.address.neighborhood}, {CLINIC_CONFIG.contact.address.city}{' '}
                  - {CLINIC_CONFIG.contact.address.state}
                </p>
                <a
                  href={CLINIC_CONFIG.contact.mapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-plum shrink-0 px-4 py-2 text-xs"
                >
                  <span>Abrir Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5 text-champagne-600" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
