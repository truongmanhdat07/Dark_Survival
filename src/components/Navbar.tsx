import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { RELEASE_CONFIG } from '../config/release';
import { HAS_GALLERY_IMAGES } from '../config/gallery';
import { useLanguage } from '../i18n/LanguageContext';

interface NavbarProps {
  onDownloadClick: () => void;
}

export function Navbar({ onDownloadClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const { lang, setLang, content } = useLanguage();

  const navItems = HAS_GALLERY_IMAGES
    ? content.nav
    : content.nav.filter((item) => item.href !== '#thu-vien');

  useEffect(() => {
    const sectionHrefs = navItems.map((item) => item.href);

    const updateOnScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
      } else {
        setScrollProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      }

      // Scroll-spy: clear highlight while in Hero (#top), otherwise highlight the current section
      const threshold = 140;
      let current: string | null = null;
      for (const href of sectionHrefs) {
        const el = document.getElementById(href.slice(1));
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = href;
        }
      }
      setActiveHref(current);
    };

    updateOnScroll();
    window.addEventListener('scroll', updateOnScroll, { passive: true });
    window.addEventListener('resize', updateOnScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateOnScroll);
      window.removeEventListener('resize', updateOnScroll);
    };
  }, [navItems]);

  const handleDownload = () => {
    setMobileOpen(false);
    onDownloadClick();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[rgba(212,168,75,0.16)] bg-[#08080C]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#top"
          className="relative flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-[#F2C96B]"
          aria-label={content.a11y.logoAriaLabel}
        >
          <span
            className="pointer-events-none absolute -inset-x-3 -inset-y-1 rounded-full opacity-30 blur-md"
            style={{
              background:
                'radial-gradient(circle, rgba(242,201,107,0.55) 0%, rgba(200,40,46,0.22) 55%, transparent 75%)',
            }}
            aria-hidden="true"
          />
          <img
            src="./assets/ui/Logo_DarkSurvival.png"
            alt="Dark Survival"
            className="relative z-10 h-10 w-auto object-contain brightness-[1.22] contrast-[1.08] drop-shadow-[0_0_6px_rgba(242,201,107,0.35)] sm:h-11"
          />
        </a>

        {/* Desktop Nav Links */}
        <nav aria-label={content.a11y.mainNavAriaLabel} className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`shrink-0 whitespace-nowrap rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#D4A84B]/12 text-[#F2C96B]'
                    : 'text-[#A6A095] hover:bg-[#1A1A24] hover:text-[#F3EFE6]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Language Toggle + CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Segmented VI | EN Toggle */}
          <div
            role="group"
            aria-label={content.a11y.langToggleLabel}
            className="inline-flex items-center rounded-md border border-[rgba(212,168,75,0.28)] bg-[#121218] p-0.5 font-mono-tech text-xs font-medium"
          >
            <button
              type="button"
              onClick={() => setLang('vi')}
              aria-pressed={lang === 'vi'}
              className={`rounded px-2 py-1 transition-colors ${
                lang === 'vi'
                  ? 'bg-[#D4A84B]/20 text-[#F2C96B]'
                  : 'text-[#A6A095] hover:text-[#F3EFE6]'
              }`}
            >
              VI
            </button>
            <span className="select-none text-[10px] text-[rgba(212,168,75,0.28)]" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`rounded px-2 py-1 transition-colors ${
                lang === 'en'
                  ? 'bg-[#D4A84B]/20 text-[#F2C96B]'
                  : 'text-[#A6A095] hover:text-[#F3EFE6]'
              }`}
            >
              EN
            </button>
          </div>

          {RELEASE_CONFIG.status === 'available' && RELEASE_CONFIG.downloadUrl ? (
            <a
              href={RELEASE_CONFIG.downloadUrl}
              download
              className="cta-shimmer inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-[#D4A84B] px-3 py-2 text-xs font-semibold text-[#0B0A08] transition-all hover:bg-[#F2C96B] active:scale-[0.98] sm:px-3.5 sm:text-sm"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{content.navCta}</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={handleDownload}
              className="cta-shimmer inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-[#D4A84B] px-3 py-2 text-xs font-semibold text-[#0B0A08] transition-all hover:bg-[#F2C96B] active:scale-[0.98] sm:px-3.5 sm:text-sm"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{content.navCta}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[rgba(212,168,75,0.2)] bg-[#121218] text-[#F3EFE6] transition-colors hover:border-[rgba(212,168,75,0.45)] lg:hidden"
            aria-label={mobileOpen ? content.a11y.closeMenuLabel : content.a11y.openMenuLabel}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* 2px Gold Scroll Progress Bar */}
      <div className="h-[2px] w-full bg-transparent" aria-hidden="true">
        <div
          className="h-full bg-gradient-to-r from-[#D4A84B] via-[#F2C96B] to-[#D4A84B] transition-[width] duration-75 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav
          aria-label={content.a11y.mobileNavAriaLabel}
          className="border-t border-[rgba(212,168,75,0.16)] bg-[#121218] px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#D4A84B]/12 text-[#F2C96B]'
                      : 'text-[#F3EFE6] hover:bg-[#1A1A24] hover:text-[#F2C96B]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
