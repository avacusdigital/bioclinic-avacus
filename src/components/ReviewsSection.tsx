import React from 'react';
import { ExternalLink, Star } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import { GoogleGIcon } from './BrandIcons';
import { Reveal } from './Reveal';

export const ReviewsSection: React.FC = () => {
  return (
    <section
      id="avaliacoes"
      aria-labelledby="avaliacoes-heading"
      className="relative scroll-mt-[68px] bg-silk py-12 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal direction="scale">
          <div className="surface-plum-atelier relative overflow-hidden rounded-[2rem] border border-champagne-300/35 px-6 py-9 text-champagne-50 shadow-atelier sm:px-10 sm:py-11">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full bg-champagne-200/12 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-champagne-300/10 blur-3xl"
            />

            <div className="relative flex flex-col items-center justify-between gap-7 text-center md:flex-row md:text-left">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-champagne-300/35 bg-plum-950/45 px-3.5 py-1.5 backdrop-blur-sm">
                  <GoogleGIcon className="h-4 w-4" />
                  <span className="font-brand text-[11px] font-semibold uppercase tracking-[0.2em] text-champagne-200">
                    Avaliações no Google
                  </span>
                </div>

                <h2
                  id="avaliacoes-heading"
                  className="mt-4 font-display text-3xl font-normal text-champagne-50 sm:text-4xl"
                >
                  Compartilhe sua experiência
                </h2>

                <p className="mt-2.5 text-sm leading-relaxed text-champagne-100/80 sm:text-base">
                  Já realizou atendimento na {CLINIC_CONFIG.name}? Sua avaliação no Google ajuda
                  outras pessoas em {CLINIC_CONFIG.contact.address.city} a conhecerem nosso cuidado
                  e atendimento.
                </p>

                <div
                  className="mt-4 flex items-center justify-center gap-1.5 md:justify-start"
                  aria-hidden="true"
                >
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-champagne-200 text-champagne-200"
                    />
                  ))}
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-center gap-2.5 md:items-end">
                <a
                  href={CLINIC_CONFIG.reviews.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-champagne px-7 py-3.5"
                >
                  <GoogleGIcon className="h-4 w-4" />
                  <span>Avaliar no Google</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <span className="text-[11px] text-champagne-200/75">
                  Abertura direta no perfil oficial do Google
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
