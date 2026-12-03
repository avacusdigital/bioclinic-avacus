import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  CalendarCheck2,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { SERVICES, ServiceCategory, ServiceItem } from '../config/clinic';
import { scrollToSectionId } from './Header';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  selectedServiceId: string;
  onSelectService: (service: ServiceItem) => void;
}

type FilterOption = 'all' | ServiceCategory;

interface CategoryCarouselProps {
  indexBadge: string;
  title: string;
  subtitle: string;
  items: ServiceItem[];
  variant: 'light' | 'silk' | 'plum-accent';
  selectedServiceId: string;
  onCardAction: (service: ServiceItem) => void;
}

const CategoryCarousel: React.FC<CategoryCarouselProps> = ({
  indexBadge,
  title,
  subtitle,
  items,
  variant,
  selectedServiceId,
  onCardAction,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft < maxScroll - 8);
    setScrollProgress(maxScroll > 0 ? Math.min(100, (el.scrollLeft / maxScroll) * 100) : 100);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState, items.length]);

  const scrollTrack = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.82));
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  const containerTone =
    variant === 'silk'
      ? 'border-champagne-400/35 bg-silk/80'
      : variant === 'plum-accent'
        ? 'border-plum-800/20 bg-gradient-to-br from-silk via-champagne-50 to-sand/65'
        : 'border-champagne-300/45 bg-alabaster';

  return (
    <div className={`animate-step-in rounded-3xl border p-5 shadow-card-mh sm:p-7 ${containerTone}`}>
      <div className="mb-5 flex flex-col justify-between gap-4 border-b border-champagne-400/30 pb-4 sm:flex-row sm:items-end">
        <div className="min-w-0">
          <span className="font-brand text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne-600">
            {indexBadge} · {items.length}{' '}
            {items.length === 1 ? 'procedimento' : 'procedimentos'}
          </span>
          <h3 className="mt-1 font-display text-2xl font-normal text-plum-800 sm:text-3xl">
            {title}
          </h3>
          <p className="mt-1 text-xs text-ink/70 sm:text-[13px]">{subtitle}</p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => scrollTrack('prev')}
            disabled={!canScrollPrev}
            aria-label={`Voltar em ${title}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-champagne-400/60 bg-alabaster text-plum-800 transition-all duration-200 hover:-translate-y-0.5 hover:bg-plum-800 hover:text-champagne-50 active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:translate-y-0 disabled:hover:bg-alabaster disabled:hover:text-plum-800"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack('next')}
            disabled={!canScrollNext}
            aria-label={`Avançar em ${title}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-champagne-400/60 bg-alabaster text-plum-800 transition-all duration-200 hover:-translate-y-0.5 hover:bg-plum-800 hover:text-champagne-50 active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:translate-y-0 disabled:hover:bg-alabaster disabled:hover:text-plum-800"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Trilho Horizontal */}
      <div
        ref={trackRef}
        onScroll={updateScrollState}
        role="region"
        aria-label={`Lista de ${title}`}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 pt-1 sm:gap-5"
      >
        {items.map((service, idx) => {
          const isSelected = selectedServiceId === service.id;
          return (
            <article
              key={service.id}
              className={`group flex shrink-0 snap-start flex-col overflow-hidden rounded-2xl border bg-alabaster transition-all duration-300 hover:-translate-y-1 hover:shadow-card-mh-hover ${
                items.length <= 2
                  ? 'w-[84%] sm:w-[48%] lg:w-[48.8%]'
                  : 'w-[84%] sm:w-[47%] lg:w-[31.8%]'
              } ${
                isSelected
                  ? 'border-plum-800 ring-2 ring-champagne-400/65 shadow-soft-gold'
                  : 'border-champagne-300/50 shadow-card-mh'
              }`}
            >
              <div className="relative overflow-hidden bg-silk">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-plum-950/30 via-transparent to-transparent"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full border border-champagne-200/40 bg-plum-900/80 px-3 py-1 font-brand text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne-100 backdrop-blur-sm">
                  0{idx + 1} · {service.categoryLabel}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h4 className="font-display text-xl font-normal leading-snug text-plum-800">
                  {service.name}
                </h4>
                <p className="mt-2 flex-1 text-[13px] leading-relaxed text-ink/75">
                  {service.shortDescription}
                </p>

                <div className="mt-4 border-t border-champagne-300/35 pt-3.5">
                  <button
                    type="button"
                    onClick={() => onCardAction(service)}
                    className={`inline-flex w-full items-center justify-between rounded-full px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-all duration-300 active:scale-[0.98] ${
                      isSelected
                        ? 'bg-plum-800 text-champagne-50 shadow-sm'
                        : 'border border-champagne-400/55 bg-silk/80 text-plum-800 hover:border-plum-800 hover:bg-plum-800 hover:text-champagne-50'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <CalendarCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {isSelected ? 'Selecionado no agendamento' : 'Agendar procedimento'}
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Barra de progresso discreta */}
      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-champagne-300/35">
          <div
            className="h-full rounded-full bg-gradient-to-r from-champagne-500 to-plum-800 transition-all duration-300"
            style={{ width: `${Math.max(22, scrollProgress)}%` }}
          />
        </div>
        <span className="text-[11px] font-medium text-ink/55 sm:hidden">
          Deslize para explorar
        </span>
      </div>
    </div>
  );
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  selectedServiceId,
  onSelectService,
}) => {
  const [filter, setFilter] = useState<FilterOption>('all');

  const harmonizacaoServices = SERVICES.filter((s) => s.category === 'harmonizacao');
  const rejuvenescimentoServices = SERVICES.filter((s) => s.category === 'rejuvenescimento');
  const corporalIntegrativaServices = SERVICES.filter((s) => s.category === 'corporal-integrativa');

  const showHarmonizacao = filter === 'all' || filter === 'harmonizacao';
  const showRejuvenescimento = filter === 'all' || filter === 'rejuvenescimento';
  const showCorporal = filter === 'all' || filter === 'corporal-integrativa';

  const handleCardAction = (service: ServiceItem) => {
    onSelectService(service);
    scrollToSectionId('agendamento');
  };

  const filterTabs: Array<{ key: FilterOption; label: string; count: number }> = [
    { key: 'all', label: 'Todos', count: SERVICES.length },
    { key: 'harmonizacao', label: 'Harmonização Facial', count: harmonizacaoServices.length },
    { key: 'rejuvenescimento', label: 'Rejuvenescimento & Pele', count: rejuvenescimentoServices.length },
    {
      key: 'corporal-integrativa',
      label: 'Corporal & Saúde Integrativa',
      count: corporalIntegrativaServices.length,
    },
  ];

  return (
    <section
      id="procedimentos"
      aria-labelledby="procedimentos-heading"
      className="surface-alabaster-glow relative scroll-mt-[68px] py-12 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho Editorial */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal direction="left">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 font-brand text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne-600">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Portfólio Clínico · MH Clinic</span>
              </span>
              <h2
                id="procedimentos-heading"
                className="mt-1.5 font-display text-3xl font-normal text-plum-800 sm:text-4xl lg:text-[2.75rem]"
              >
                Procedimentos e Cuidados
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/75 sm:text-base">
                Cuidados em harmonização facial, rejuvenescimento facial e corporal e saúde
                integrativa, sempre planejados após avaliação presencial individual.
              </p>
            </div>
          </Reveal>

          {/* Filtros de Categoria */}
          <Reveal direction="right" delayMs={70}>
            <div
              role="group"
              aria-label="Filtrar procedimentos por área"
              className="flex flex-wrap gap-2"
            >
              {filterTabs.map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(tab.key)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-300 ${
                      active
                        ? 'border-plum-800 bg-plum-800 text-champagne-50 shadow-soft-gold'
                        : 'border-champagne-400/55 bg-alabaster text-plum-800 hover:border-plum-800/45 hover:bg-silk'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                        active
                          ? 'bg-champagne-200/20 text-champagne-100'
                          : 'bg-silk text-champagne-700'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Categorias de Procedimentos */}
        <div className="mt-8 space-y-6">
          {showHarmonizacao && (
            <CategoryCarousel
              key="cat-harmonizacao"
              indexBadge="Área 01"
              title="Harmonização Facial"
              subtitle="Equilíbrio de proporções, contornos faciais e suavização de linhas periorais."
              items={harmonizacaoServices}
              variant="light"
              selectedServiceId={selectedServiceId}
              onCardAction={handleCardAction}
            />
          )}

          {showRejuvenescimento && (
            <CategoryCarousel
              key="cat-rejuvenescimento"
              indexBadge="Área 02"
              title="Rejuvenescimento & Qualidade da Pele"
              subtitle="Cuidados voltados à face, ao pescoço, ao estímulo de colágeno e à sustentação."
              items={rejuvenescimentoServices}
              variant="silk"
              selectedServiceId={selectedServiceId}
              onCardAction={handleCardAction}
            />
          )}

          {showCorporal && (
            <CategoryCarousel
              key="cat-corporal-integrativa"
              indexBadge="Área 03"
              title="Corporal & Saúde Integrativa"
              subtitle="Tratamentos estéticos corporais e abordagem integrada de cuidados faciais e corporais."
              items={corporalIntegrativaServices}
              variant="plum-accent"
              selectedServiceId={selectedServiceId}
              onCardAction={handleCardAction}
            />
          )}
        </div>
      </div>
    </section>
  );
};
