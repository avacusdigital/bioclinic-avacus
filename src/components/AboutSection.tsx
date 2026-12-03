import React from 'react';
import { Award, Building2, CalendarDays, CheckCircle2, MapPin } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import { scrollToSectionId } from './Header';
import { Reveal } from './Reveal';

export const AboutSection: React.FC = () => {
  const handleBookClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToSectionId('agendamento');
    window.history.replaceState(null, '', '#agendamento');
  };

  return (
    <section
      id="sobre"
      aria-labelledby="sobre-heading"
      className="surface-silk-editorial relative scroll-mt-[68px] overflow-hidden py-12 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna Esquerda — Protagonismo da Dra. Mariana Harkbart e da MH Clinic */}
          <div className="lg:col-span-7">
            <Reveal direction="left">
              <span className="font-brand text-[11px] font-semibold uppercase tracking-[0.26em] text-champagne-600">
                Sobre a Profissional e a Clínica
              </span>
              <h2
                id="sobre-heading"
                className="mt-2 font-display text-3xl font-normal leading-tight text-plum-800 sm:text-4xl lg:text-[2.75rem]"
              >
                {CLINIC_CONFIG.professional.name}
              </h2>
              <p className="mt-2 font-brand text-xs font-semibold uppercase tracking-[0.2em] text-champagne-600">
                {CLINIC_CONFIG.shortBrand} · {CLINIC_CONFIG.professional.registration}
              </p>

              <div aria-hidden="true" className="champagne-hairline mt-5 h-[1.5px] max-w-[140px]" />

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink/80 sm:text-base">
                <p>
                  A <strong>{CLINIC_CONFIG.name}</strong> ({CLINIC_CONFIG.shortBrand}) é dedicada a
                  cuidados em <strong>Harmonização Facial</strong>,{' '}
                  <strong>Rejuvenescimento Facial e Corporal</strong> e{' '}
                  <strong>Saúde Integrativa</strong> em{' '}
                  <strong>
                    {CLINIC_CONFIG.contact.address.city} - {CLINIC_CONFIG.contact.address.state}
                  </strong>
                  .
                </p>
                <p>
                  Cada atendimento é iniciado por uma escuta atenta e avaliação presencial
                  individualizada, respeitando as proporções, a naturalidade e os objetivos de cada
                  paciente antes de qualquer indicação de procedimento.
                </p>
              </div>

              {/* 4 Pilares de Atuação */}
              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {CLINIC_CONFIG.focusAreas.map((area) => (
                  <div
                    key={area}
                    className="flex items-center gap-2.5 rounded-2xl border border-champagne-400/40 bg-alabaster/90 px-4 py-3 shadow-card-mh"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-plum-800"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-plum-800">{area}</span>
                  </div>
                ))}
              </div>

              {/* Cartões Institucionais Verificados (CRBM + Empresa + Endereço) */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-champagne-400/40 bg-alabaster p-4">
                  <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne-600">
                    <Award className="h-3.5 w-3.5 text-plum-800" aria-hidden="true" />
                    <span>Registro Profissional</span>
                  </div>
                  <p className="mt-1.5 font-display text-lg text-plum-800">
                    {CLINIC_CONFIG.professional.registration}
                  </p>
                  <p className="mt-0.5 text-xs text-ink/70">
                    {CLINIC_CONFIG.professional.role}: {CLINIC_CONFIG.professional.name}
                  </p>
                </div>

                <div className="rounded-2xl border border-champagne-400/40 bg-alabaster p-4">
                  <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne-600">
                    <Building2 className="h-3.5 w-3.5 text-plum-800" aria-hidden="true" />
                    <span>Identificação Institucional</span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-plum-800">
                    {CLINIC_CONFIG.legalName}
                  </p>
                  <p className="mt-0.5 text-xs text-ink/70">CNPJ: {CLINIC_CONFIG.cnpj}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a href="#agendamento" onClick={handleBookClick} className="btn-plum">
                  <CalendarDays className="h-4 w-4 text-champagne-200" aria-hidden="true" />
                  <span>Solicitar avaliação</span>
                </a>
                <span className="inline-flex items-center gap-1.5 text-xs text-ink/70">
                  <MapPin className="h-3.5 w-3.5 text-champagne-600" aria-hidden="true" />
                  {CLINIC_CONFIG.contact.address.building} · {CLINIC_CONFIG.contact.address.neighborhood}
                </span>
              </div>
            </Reveal>
          </div>

          {/* Coluna Direita — Emblema Oficial MH Clinic + Composição Editorial */}
          <div className="lg:col-span-5">
            <Reveal direction="right" delayMs={80}>
              <div className="mh-editorial-frame mx-auto max-w-md space-y-4">
                {/* Plinto em Plum Veludo integrando 100% o Logotipo Oficial MH Clinic */}
                <div className="overflow-hidden rounded-3xl border border-champagne-400/50 bg-plum-800 p-6 shadow-atelier">
                  <div className="mx-auto flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl bg-plum-800">
                    <img
                      src={CLINIC_CONFIG.logo.src}
                      alt={CLINIC_CONFIG.logo.alt}
                      width={640}
                      height={400}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="mt-4 border-t border-champagne-300/20 pt-3.5 text-center">
                    <p className="font-brand text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne-200">
                      {CLINIC_CONFIG.contact.address.city} · {CLINIC_CONFIG.contact.address.stateFull}
                    </p>
                    <p className="mt-1 text-xs text-champagne-100/75">
                      {CLINIC_CONFIG.contact.address.building} — 5º andar, Sala 501
                    </p>
                  </div>
                </div>

                {/* Detalhe Editorial de Estética Avançada */}
                <div className="overflow-hidden rounded-3xl border border-champagne-400/45 bg-alabaster p-2.5 shadow-card-mh">
                  <div className="overflow-hidden rounded-2xl">
                    <img
                      src={CLINIC_CONFIG.professional.editorialImage}
                      alt={CLINIC_CONFIG.professional.editorialImageAlt}
                      width={896}
                      height={600}
                      loading="lazy"
                      className="aspect-[16/9] w-full object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
