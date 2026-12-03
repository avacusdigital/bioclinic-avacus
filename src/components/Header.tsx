import React, { useEffect, useState } from 'react';
import { CalendarDays, Menu, X } from 'lucide-react';
import { CLINIC_CONFIG, NAV_LINKS } from '../config/clinic';

export function scrollToSectionId(id: string): void {
  const target = document.getElementById(id);
  if (!target) return;
  const header = document.querySelector('header');
  const headerHeight = header ? header.getBoundingClientRect().height : 68;
  const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight;
  window.scrollTo({
    top: Math.max(0, Math.round(targetTop)),
    behavior: 'smooth',
  });
}

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('inicio');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollToSectionId(id);
    window.history.replaceState(null, '', `#${id}`);
    setActiveSection(id);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 h-[68px] w-full transition-all duration-300 ${
          scrolled
            ? 'border-b border-champagne-400/40 bg-alabaster/95 shadow-[0_12px_30px_-18px_rgba(49,18,28,0.22)] backdrop-blur-md'
            : 'border-b border-champagne-400/20 bg-alabaster/95 backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Identidade MH Clinic */}
          <a
            href="#inicio"
            onClick={(e) => handleNavClick(e, 'inicio')}
            className="group flex min-w-0 items-center gap-3 focus-visible:rounded-full"
            aria-label={`${CLINIC_CONFIG.name} — Ir para o início`}
          >
            <span className="champagne-ring relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full p-[1.5px] shadow-soft-gold transition-transform duration-300 group-hover:scale-105">
              <img
                src={CLINIC_CONFIG.logo.markSrc}
                alt={CLINIC_CONFIG.logo.alt}
                width={44}
                height={44}
                className="h-full w-full rounded-full bg-plum-800 object-cover"
              />
            </span>
            <div className="flex min-w-0 flex-col leading-tight">
              <span className="font-brand text-[13px] font-semibold uppercase tracking-[0.26em] text-plum-800 sm:text-sm">
                {CLINIC_CONFIG.shortBrand}
              </span>
              <span className="truncate font-display text-[13px] text-champagne-600 sm:text-[14px]">
                {CLINIC_CONFIG.displayTitle}
              </span>
            </div>
          </a>

          {/* Navegação Desktop */}
          <nav aria-label="Navegação principal" className="hidden lg:block">
            <ul className="flex items-center gap-0.5 xl:gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => handleNavClick(e, link.id)}
                      data-active={isActive ? 'true' : 'false'}
                      aria-current={isActive ? 'location' : undefined}
                      className={`nav-mh-item inline-block rounded-full px-2.5 py-2 text-[13px] font-medium tracking-wide transition-colors duration-200 xl:px-3 ${
                        isActive
                          ? 'font-semibold text-plum-800'
                          : 'text-ink/75 hover:text-plum-800'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* CTA discreto Desktop + Menu Mobile */}
          <div className="flex items-center gap-2.5">
            <a
              href="#agendamento"
              onClick={(e) => handleNavClick(e, 'agendamento')}
              className="hidden items-center gap-2 rounded-full bg-plum-800 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-champagne-50 shadow-soft-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-plum-700 xl:inline-flex"
            >
              <CalendarDays className="h-3.5 w-3.5 text-champagne-200" aria-hidden="true" />
              <span>Agendar</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-champagne-400/60 bg-silk text-plum-800 transition-all duration-200 hover:bg-sand active:scale-95 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Menu Mobile: Painel compacto flutuante no lado direito (fora do header para evitar containing block do backdrop-blur) */}
      <div
        id="mobile-navigation"
        aria-hidden={!mobileOpen}
        className={`fixed left-0 top-[68px] z-50 h-[calc(100dvh-68px)] w-screen transition-opacity duration-300 lg:hidden ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div
          onClick={() => setMobileOpen(false)}
          className="h-full w-full bg-plum-950/35 backdrop-blur-[2px]"
          aria-hidden="true"
        />

        <nav
          aria-label="Navegação móvel"
          className={`fixed right-3 top-[78px] z-50 w-[256px] max-w-[80vw] overflow-hidden rounded-3xl border border-champagne-400/55 bg-alabaster p-3.5 shadow-atelier transition-all duration-300 ${
            mobileOpen ? 'translate-x-0 opacity-100' : 'translate-x-5 opacity-0'
          }`}
        >
          <div className="mb-2 flex items-center justify-between border-b border-champagne-300/40 px-2.5 pb-2.5">
            <span className="font-brand text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne-600">
              {CLINIC_CONFIG.shortBrand}
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              tabIndex={mobileOpen ? 0 : -1}
              aria-label="Fechar painel de menu"
              className="flex h-7 w-7 items-center justify-center rounded-full text-plum-800/75 transition-colors hover:bg-silk hover:text-plum-800"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <ul className="flex flex-col gap-0.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleNavClick(e, link.id)}
                    tabIndex={mobileOpen ? 0 : -1}
                    className={`flex items-center justify-between rounded-xl px-3 py-2 text-[13px] font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-plum-800 font-semibold text-champagne-50'
                        : 'text-ink/85 hover:bg-silk hover:text-plum-800'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full transition-opacity ${
                        isActive ? 'bg-champagne-200 opacity-100' : 'opacity-0'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </>
  );
};
