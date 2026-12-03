import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { CLINIC_CONFIG, FAQ_ITEMS } from '../config/clinic';
import { Reveal } from './Reveal';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0]?.id ?? '');

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative scroll-mt-[68px] bg-alabaster py-12 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <Reveal direction="up">
            <span className="inline-flex items-center gap-1.5 font-brand text-[11px] font-semibold uppercase tracking-[0.26em] text-champagne-600">
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Dúvidas Frequentes</span>
            </span>
            <h2
              id="faq-heading"
              className="mt-1.5 font-display text-3xl font-normal text-plum-800 sm:text-4xl lg:text-[2.75rem]"
            >
              Perguntas Frequentes
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-ink/75">
              Esclarecimentos essenciais sobre procedimentos, avaliação e agendamento na{' '}
              {CLINIC_CONFIG.name}.
            </p>
          </Reveal>
        </div>

        <Reveal direction="up" delayMs={70}>
          <div className="mt-8 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? 'border-plum-800/40 bg-silk/85 shadow-card-mh'
                      : 'border-champagne-400/40 bg-alabaster hover:border-champagne-500/70 hover:bg-silk/40'
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      id={`faq-btn-${item.id}`}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-brand text-xs font-semibold tracking-[0.18em] text-champagne-600">
                          0{idx + 1}
                        </span>
                        <span className="font-display text-lg text-plum-800 sm:text-xl">
                          {item.question}
                        </span>
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? 'rotate-180 border-plum-800 bg-plum-800 text-champagne-50'
                            : 'border-champagne-400/55 bg-silk text-plum-800'
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-btn-${item.id}`}
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="border-t border-champagne-300/35 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-ink/80 sm:px-6">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
