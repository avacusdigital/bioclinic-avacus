import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Info,
  MoveHorizontal,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { BEFORE_AFTER_GALLERY, BeforeAfterItem, CLINIC_CONFIG } from '../config/clinic';
import { scrollToSectionId } from './Header';
import { Reveal } from './Reveal';

interface ComparisonCardProps {
  item: BeforeAfterItem;
  indexLabel: string;
}

const ComparisonCard: React.FC<ComparisonCardProps> = ({ item, indexLabel }) => {
  const [dividerPercent, setDividerPercent] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setDividerPercent(50);
  }, [item.id]);

  const updateDividerFromClientX = useCallback((clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setDividerPercent(Math.max(5, Math.min(95, raw)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateDividerFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateDividerFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignora se já liberado
    }
    setIsDragging(false);
  };

  const handleSliderKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setDividerPercent((prev) => Math.max(5, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setDividerPercent((prev) => Math.min(95, prev + 5));
    }
  };

  const categoryBadge =
    item.category === 'harmonizacao'
      ? 'Harmonização'
      : item.category === 'rejuvenescimento'
        ? 'Rejuvenescimento'
        : 'Corporal';

  return (
    <div className="animate-step-in overflow-hidden rounded-3xl border border-champagne-400/45 bg-silk shadow-card-mh transition-all duration-300 hover:shadow-card-mh-hover">
      <div className="flex items-center justify-between gap-2 border-b border-champagne-300/35 bg-alabaster px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="shrink-0 rounded-full bg-plum-800 px-2.5 py-0.5 font-brand text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-100">
            {categoryBadge}
          </span>
          <h3 className="truncate font-display text-lg text-plum-800 sm:text-xl">
            {item.procedure}
          </h3>
        </div>
        <span className="shrink-0 text-[11px] font-semibold tracking-wider text-ink/60">
          {indexLabel}
        </span>
      </div>

      <div
        ref={stageRef}
        role="slider"
        tabIndex={0}
        aria-label={`Comparador Antes e Depois de ${item.procedure}. Arraste ou use as setas do teclado.`}
        aria-valuemin={5}
        aria-valuemax={95}
        aria-valuenow={Math.round(dividerPercent)}
        onKeyDown={handleSliderKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{ touchAction: 'none' }}
        className="relative aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden bg-sand"
      >
        <img
          src={item.afterImage}
          alt={item.afterAlt}
          width={1080}
          height={760}
          draggable={false}
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />

        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - dividerPercent}% 0 0)` }}
        >
          <img
            src={item.beforeImage}
            alt={item.beforeAlt}
            width={1080}
            height={760}
            draggable={false}
            loading="lazy"
            className="h-full w-full object-cover object-center"
          />
        </div>

        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-plum-950/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-50 backdrop-blur-sm">
          Antes
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-alabaster/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-plum-800 shadow-sm backdrop-blur-sm">
          Depois
        </span>

        <div
          aria-hidden="true"
          style={{ left: `${dividerPercent}%` }}
          className="pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-alabaster shadow-[0_0_14px_rgba(49,18,28,0.45)]"
        >
          <div
            className={`absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-champagne-200 bg-plum-800 text-champagne-50 shadow-atelier transition-transform duration-200 ${
              isDragging ? 'scale-110 bg-plum-700' : 'scale-100'
            }`}
          >
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>
      </div>
    </div>
  );
};

const CARE_STAGES = [
  {
    step: '01',
    title: 'Avaliação Presencial',
    description:
      'Análise individualizada das proporções, da qualidade da pele e dos objetivos estéticos de cada paciente.',
  },
  {
    step: '02',
    title: 'Planejamento Integrado',
    description:
      'Indicação criteriosa de procedimentos em harmonização facial, rejuvenescimento ou cuidados corporais e integrativos.',
  },
  {
    step: '03',
    title: 'Acompanhamento Ético',
    description:
      'Condução transparente, respeitando a naturalidade, a individualidade biológica e as orientações profissionais.',
  },
] as const;

export const BeforeAfterSection: React.FC = () => {
  const [mobileIndex, setMobileIndex] = useState(0);
  const [desktopPage, setDesktopPage] = useState(0);
  const swipeStartXRef = useRef<number | null>(null);

  const total = BEFORE_AFTER_GALLERY.length;

  const handleGoBooking = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToSectionId('agendamento');
    window.history.replaceState(null, '', '#agendamento');
  };

  // Quando ainda não há fotografias reais autorizadas de pacientes, exibimos uma seção editorial ética
  // sem inventar pacientes fictícios ou resultados simulados.
  if (total === 0) {
    return (
      <section
        id="antes-e-depois"
        aria-labelledby="antes-depois-heading"
        className="relative scroll-mt-[68px] bg-alabaster py-12 sm:py-14 lg:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <Reveal direction="left" className="lg:col-span-5">
              <div>
                <span className="inline-flex items-center gap-2 font-brand text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne-600">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Cuidado &amp; Ética Clínica</span>
                </span>
                <h2
                  id="antes-depois-heading"
                  className="mt-1.5 font-display text-3xl font-normal text-plum-800 sm:text-4xl lg:text-[2.6rem]"
                >
                  Resultados &amp; Acompanhamento Individualizado
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink/75 sm:text-base">
                  Na {CLINIC_CONFIG.shortBrand}, cada protocolo é planejado de forma exclusiva. Não
                  utilizamos imagens fictícias nem promessas padronizadas: os resultados variam
                  conforme as características individuais e a avaliação presencial com a{' '}
                  {CLINIC_CONFIG.professional.name}.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a href="#agendamento" onClick={handleGoBooking} className="btn-plum">
                    <CalendarDays className="h-4 w-4 text-champagne-200" aria-hidden="true" />
                    <span>Agendar avaliação</span>
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delayMs={80} className="lg:col-span-7">
              <div className="rounded-3xl border border-champagne-400/45 bg-silk/75 p-5 shadow-card-mh sm:p-7">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {CARE_STAGES.map((stage) => (
                    <div
                      key={stage.step}
                      className="flex flex-col rounded-2xl border border-champagne-300/50 bg-alabaster p-4"
                    >
                      <span className="font-brand text-xs font-semibold tracking-[0.2em] text-champagne-600">
                        {stage.step}
                      </span>
                      <h3 className="mt-2 font-display text-lg text-plum-800">{stage.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink/75">
                        {stage.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-start gap-3 rounded-2xl border border-plum-800/15 bg-plum-800 px-4 py-3.5 text-xs leading-relaxed text-champagne-100/90">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-champagne-200"
                    aria-hidden="true"
                  />
                  <p>
                    <strong className="font-semibold text-champagne-50">
                      Compromisso com a transparência:
                    </strong>{' '}
                    Esta seção está estruturada para apresentar comparativos clínicos reais somente
                    mediante autorização expressa de pacientes. Durante a avaliação presencial, você
                    recebe orientações completas sobre o procedimento mais indicado para o seu caso.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    );
  }

  const desktopTotalPages = Math.ceil(total / 2);
  const prevDesktop = () =>
    setDesktopPage((prev) => ((prev - 1) % desktopTotalPages + desktopTotalPages) % desktopTotalPages);
  const nextDesktop = () => setDesktopPage((prev) => (prev + 1) % desktopTotalPages);
  const prevMobile = () => setMobileIndex((prev) => ((prev - 1) % total + total) % total);
  const nextMobile = () => setMobileIndex((prev) => (prev + 1) % total);

  const desktopItems = BEFORE_AFTER_GALLERY.slice(desktopPage * 2, desktopPage * 2 + 2);
  const activeMobileItem = BEFORE_AFTER_GALLERY[mobileIndex];

  const handleSwipeStart = (e: React.TouchEvent<HTMLDivElement>) => {
    swipeStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleSwipeEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const startX = swipeStartXRef.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    swipeStartXRef.current = null;
    if (startX === null || endX === null) return;
    const delta = endX - startX;
    if (Math.abs(delta) > 48) {
      if (delta < 0) nextMobile();
      else prevMobile();
    }
  };

  return (
    <section
      id="antes-e-depois"
      aria-labelledby="antes-depois-heading"
      className="relative scroll-mt-[68px] bg-alabaster py-12 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <Reveal direction="left">
            <div>
              <span className="font-brand text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne-600">
                Galeria Autorizada
              </span>
              <h2
                id="antes-depois-heading"
                className="mt-1 font-display text-3xl font-normal text-plum-800 sm:text-4xl lg:text-[2.6rem]"
              >
                Resultados
              </h2>
              <p className="mt-1.5 text-sm text-ink/75">
                Arraste o divisor central em cada imagem para visualizar o comparativo.
              </p>
            </div>
          </Reveal>

          <Reveal direction="right" delayMs={60}>
            <div className="hidden items-center gap-3 md:flex">
              <span
                aria-live="polite"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/70"
              >
                {desktopPage * 2 + 1}–{Math.min(desktopPage * 2 + 2, total)} de {total}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevDesktop}
                  aria-label="Comparações anteriores"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-champagne-400/55 bg-silk text-plum-800 transition-all hover:bg-plum-800 hover:text-champagne-50"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextDesktop}
                  aria-label="Próximas comparações"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-champagne-400/55 bg-silk text-plum-800 transition-all hover:bg-plum-800 hover:text-champagne-50"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-6 hidden gap-6 md:grid md:grid-cols-2">
          {desktopItems.map((item, idx) => (
            <ComparisonCard
              key={item.id}
              item={item}
              indexLabel={`${desktopPage * 2 + idx + 1} de ${total}`}
            />
          ))}
        </div>

        <div className="mt-6 md:hidden">
          <ComparisonCard
            key={activeMobileItem.id}
            item={activeMobileItem}
            indexLabel={`${mobileIndex + 1} de ${total}`}
          />

          <div
            onTouchStart={handleSwipeStart}
            onTouchEnd={handleSwipeEnd}
            className="mt-4 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevMobile}
                aria-label="Comparação anterior"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-champagne-400/55 bg-silk text-plum-800"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextMobile}
                aria-label="Próxima comparação"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-champagne-400/55 bg-silk text-plum-800"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-champagne-400/40 bg-silk px-4 py-3 text-xs leading-relaxed text-ink/75">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-champagne-600" aria-hidden="true" />
          <p>
            Resultados individuais podem variar conforme cada organismo e dependem de avaliação
            presencial.
          </p>
        </div>
      </div>
    </section>
  );
};
