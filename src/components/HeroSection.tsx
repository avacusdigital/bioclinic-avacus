import React from 'react';
import { ArrowDownRight, CalendarDays, MapPin, ShieldCheck } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import { WhatsAppIcon } from './BrandIcons';
import { scrollToSectionId } from './Header';

export const HeroSection: React.FC = () => {
  const handleGoTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToSectionId(id);
    window.history.replaceState(null, '', `#${id}`);
  };

  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="surface-plum-atelier relative scroll-mt-[68px] overflow-hidden text-champagne-50"
    >
      {/* Fundo arquitetônico exclusivo MH Clinic com leitura de alto contraste */}
      <picture aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
        <source media="(min-width: 768px)" srcSet={CLINIC_CONFIG.hero.desktopImage} />
        <img
          src={CLINIC_CONFIG.hero.mobileImage}
          alt=""
          width={1920}
          height={1080}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-center opacity-25 mix-blend-luminosity"
        />
      </picture>

      {/* Camadas de profundidade plum veludo & brilho champagne */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-plum-950/90 via-plum-800/82 to-plum-900/92"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-champagne-300/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-8 h-96 w-96 rounded-full bg-champagne-200/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Coluna Editorial Principal */}
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-champagne-300/35 bg-plum-950/45 px-4 py-1.5 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-champagne-200" aria-hidden="true" />
              <span className="font-brand text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne-200">
                {CLINIC_CONFIG.shortBrand} · {CLINIC_CONFIG.contact.address.city} -{' '}
                {CLINIC_CONFIG.contact.address.state}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="mt-5 font-display text-4xl font-normal leading-[1.08] tracking-tight text-champagne-50 sm:text-5xl lg:text-[3.5rem]"
            >
              {CLINIC_CONFIG.displayTitle}
            </h1>

            <p className="mt-3 font-brand text-xs font-medium uppercase tracking-[0.22em] text-champagne-200 sm:text-sm">
              {CLINIC_CONFIG.specialty}
            </p>

            <div aria-hidden="true" className="champagne-hairline mt-5 h-[1.5px] max-w-xs opacity-75" />

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-champagne-100/85 sm:text-base">
              {CLINIC_CONFIG.tagline} Atendimento individualizado no{' '}
              {CLINIC_CONFIG.contact.address.building}, no bairro{' '}
              {CLINIC_CONFIG.contact.address.neighborhood}, em{' '}
              {CLINIC_CONFIG.contact.address.city} - {CLINIC_CONFIG.contact.address.state}.
            </p>

            {/* Credencial Profissional e Identificação */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2.5 rounded-2xl border border-champagne-300/30 bg-plum-950/45 px-4 py-2.5 backdrop-blur-sm">
                <ShieldCheck className="h-4 w-4 shrink-0 text-champagne-200" aria-hidden="true" />
                <div className="leading-tight">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne-300/90">
                    Registro Profissional
                  </p>
                  <p className="text-xs font-semibold text-champagne-50 sm:text-[13px]">
                    {CLINIC_CONFIG.professional.registration}
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-2.5 rounded-2xl border border-champagne-300/25 bg-plum-950/35 px-4 py-2.5 backdrop-blur-sm">
                <MapPin className="h-4 w-4 shrink-0 text-champagne-200" aria-hidden="true" />
                <div className="leading-tight">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne-300/90">
                    Localização
                  </p>
                  <p className="text-xs font-medium text-champagne-50 sm:text-[13px]">
                    {CLINIC_CONFIG.contact.address.building} · Sala 501
                  </p>
                </div>
              </div>
            </div>

            {/* CTAs Principais */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#agendamento"
                onClick={(e) => handleGoTo(e, 'agendamento')}
                className="btn-champagne w-full sm:w-auto"
              >
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                <span>Agendar atendimento</span>
              </a>

              <a
                href={CLINIC_CONFIG.contact.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-champagne w-full sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>Falar pelo WhatsApp</span>
              </a>

              <a
                href="#procedimentos"
                onClick={(e) => handleGoTo(e, 'procedimentos')}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-champagne-200/90 transition-colors hover:text-champagne-50"
              >
                <span>Ver procedimentos</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Coluna Visual Editorial em Arco Champagne */}
          <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
            <div className="relative mx-auto max-w-[390px]">
              {/* Moldura arquitetônica externa deslocada */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2.5 translate-x-2 translate-y-2 rounded-t-[13rem] rounded-b-3xl border border-champagne-300/40"
              />

              <div className="relative overflow-hidden rounded-t-[12.5rem] rounded-b-3xl border border-champagne-200/45 bg-plum-950 shadow-atelier">
                <img
                  src={CLINIC_CONFIG.hero.editorialCardImage}
                  alt={CLINIC_CONFIG.hero.mainImageAlt}
                  width={896}
                  height={1120}
                  loading="eager"
          decoding="async"
                  className="aspect-[4/4.65] w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-plum-950/90 via-plum-950/15 to-transparent"
                />

                {/* Selo oficial MH Clinic integrado na base do arco */}
                <div className="absolute inset-x-4 bottom-4 flex items-center gap-3.5 rounded-2xl border border-champagne-300/35 bg-plum-900/85 px-4 py-3 backdrop-blur-md">
                  <img
                    src={CLINIC_CONFIG.logo.markSrc}
                    alt={CLINIC_CONFIG.logo.alt}
                    width={46}
                    height={46}
                    className="h-11 w-11 shrink-0 rounded-full border border-champagne-300/50 bg-plum-800 object-cover"
                  />
                  <div className="min-w-0 leading-tight">
                    <p className="font-brand text-xs font-semibold uppercase tracking-[0.22em] text-champagne-200">
                      {CLINIC_CONFIG.shortBrand}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-champagne-50/90">
                      Harmonização Facial &amp; Saúde Integrativa
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Faixa horizontal discreta das 4 áreas de atuação */}
        <div className="mt-9 grid grid-cols-2 gap-2.5 border-t border-champagne-300/20 pt-6 sm:grid-cols-4 lg:mt-11">
          {CLINIC_CONFIG.focusAreas.map((area, index) => (
            <div
              key={area}
              className="flex items-center gap-2.5 rounded-xl border border-champagne-300/15 bg-plum-950/30 px-3.5 py-2.5"
            >
              <span className="font-brand text-[11px] font-semibold text-champagne-300">
                0{index + 1}
              </span>
              <span className="text-xs font-medium tracking-wide text-champagne-50/90 sm:text-[13px]">
                {area}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Filete metálico champagne inferior */}
      <div aria-hidden="true" className="champagne-hairline h-[1.5px] w-full opacity-75" />
    </section>
  );
};
