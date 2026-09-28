"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { portfolioData } from "@/lib/data";
import { useActiveSection } from "@/lib/hooks/useActiveSection";
import { useFocusTrap } from "@/lib/hooks/useFocusTrap";
import { useIntro } from "@/components/layout/IntroContext";
import { scrollToTarget } from "@/lib/lenisStore";
import { useTheme } from "@/theme/ThemeProvider";
import { useCursor } from "@/components/layout/CursorContext";
import { LogoMark } from "@/components/ui/LogoMark";
import styles from "./Navigation.module.scss";

// ── Data ─────────────────────────────────────────────────────────────────────

const allLinks = portfolioData.hero.navigation.filter((item) => !item.isTop);

// "More" is treated specially — it owns a sub-tray
const MORE_LABEL = "More";
const moreSubLinks = [
  { label: "Gallery", href: "/gallery", external: false },
];

const primaryLinks = allLinks.filter((l) => l.label !== MORE_LABEL);
const moreLink = allLinks.find((l) => l.label === MORE_LABEL);
const sectionIds = primaryLinks.map((item) => item.href.replace("#", ""));

// ── Component ─────────────────────────────────────────────────────────────────

export function Navigation() {
  const pathname = usePathname();
  const { phase } = useIntro();
  const { openModal } = useTheme();
  const { setCursor, resetCursor } = useCursor();
  const activeId = useActiveSection(sectionIds);

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // mobile sub-panel: null = main menu, "more" = more sub-panel
  const [mobilePanel, setMobilePanel] = useState<"main" | "more">("main");
  // desktop More tray
  const [moreTrayOpen, setMoreTrayOpen] = useState(false);
  const moreTrayTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const moreButtonRef = useRef<HTMLAnchorElement>(null);

  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);
  const hideTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useFocusTrap(mobileMenuRef, menuOpen);

  // Reset mobile panel when menu closes
  useEffect(() => {
    if (!menuOpen) setMobilePanel("main");
  }, [menuOpen]);

  // Scroll hide / reveal
  useEffect(() => {
    const HIDE_THRESHOLD = 80;
    const SCROLL_DELTA = 6;

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y < HIDE_THRESHOLD) {
        setHidden(false);
      } else if (y > lastScrollY.current + SCROLL_DELTA) {
        setHidden(true);
      } else if (y < lastScrollY.current - 2) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (e.clientY < 56) setHidden(false);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
      if (hideTimeout.current) clearTimeout(hideTimeout.current);
    };
  }, []);

  // Body scroll lock while menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  // Escape key closes menu
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  // ── Navigation helpers ────────────────────────────────────────────────────

  const handleNavigate = (href: string) => {
    setMenuOpen(false);
    setMoreTrayOpen(false);
    if (!href) {
      scrollToTarget(0);
      return;
    }
    if (pathname === "/") {
      // Already on home — scroll directly to the section
      scrollToTarget(href);
    }
    // If not on home, the Link component will navigate to /#section.
    // After the page loads, the browser's hash handling + our scroll-to-hash
    // effect (below) will scroll to the target.
  };

  // When on home page and hash is present, scroll to that section.
  // This handles navigation from other pages (e.g., /gallery -> /#about).
  // The delay ensures the page has rendered and Lenis is ready.
  useEffect(() => {
    if (pathname !== "/") return;

    const hash = window.location.hash;
    if (!hash) return;

    // Delay to let page render and PageTransition complete
    const timer = setTimeout(() => {
      scrollToTarget(hash);
    }, 150);

    return () => clearTimeout(timer);
  }, [pathname]);

  // ── Desktop More tray hover ───────────────────────────────────────────────

  const openMoreTray = () => {
    if (moreTrayTimeout.current) clearTimeout(moreTrayTimeout.current);
    setMoreTrayOpen(true);
  };

  const closeMoreTray = (delay = 120) => {
    moreTrayTimeout.current = setTimeout(() => setMoreTrayOpen(false), delay);
  };

  // ── Derived state ────────────────────────────────────────────────────────

  const introVisible = phase === "revealed";
  const navHidden = introVisible && hidden && !menuOpen;

  // Which nav item should appear "active":
  // – On the home page  → use intersection-observer activeId
  // – On /gallery       → "more" (because gallery lives under More)
  // – On /work/[slug]   → no primary link is active
  const isHomePage = pathname === "/";
  const isGalleryPage = pathname === "/gallery";
  const isWorkPage = pathname.startsWith("/work/");

  const effectiveActiveId: string | null = (() => {
    if (isGalleryPage || isWorkPage) return "more";
    if (isHomePage) return activeId;
    return null;
  })();

  // Whether "More" itself should appear active
  const isMoreActive = effectiveActiveId === "more";

  // Whether a specific sub-link inside the tray is the current page
  const activeTrayHref = isGalleryPage ? "/gallery" : null;

  const navPointerProps = useMemo(
    () => ({
      onMouseEnter: () => setCursor("hover"),
      onMouseLeave: () => resetCursor(),
    }),
    [setCursor, resetCursor],
  );

  return (
    <>
      {/* ── Desktop header ──────────────────────────────────────────────── */}
      <motion.header
        className={styles.nav}
        data-scrolled={scrolled}
        data-hidden={navHidden}
        initial={{ opacity: 0, y: -24 }}
        animate={
          !introVisible ? {} : navHidden ? { opacity: 0, y: -80 } : { opacity: 1, y: 0 }
        }
        transition={{
          duration: navHidden ? 0.4 : 0.65,
          ease: [0.16, 1, 0.3, 1],
          delay: introVisible && !navHidden && !scrolled ? 0.15 : 0,
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          className={styles.logo}
          onClick={() => handleNavigate("")}
          aria-label="Back to top"
          {...navPointerProps}
        >
          <LogoMark />
        </Link>

        {/* Desktop nav pill */}
        <nav className={styles.links} aria-label="Primary">
          {primaryLinks.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = effectiveActiveId === id;
            const href = isHomePage ? item.href : `/${item.href}`;
            return (
              <Link
                key={item.label}
                href={href}
                className={styles.link}
                data-active={isActive}
                onClick={() => handleNavigate(item.href)}
                {...navPointerProps}
              >
                {item.label}
                {isActive && (
                  <motion.span layoutId="nav-active-dot" className={styles.activeDot} />
                )}
              </Link>
            );
          })}

          {/* More — with hover tray */}
          {moreLink && (
            <div
              className={styles.moreWrap}
              onMouseEnter={openMoreTray}
              onMouseLeave={() => closeMoreTray()}
            >
              <Link
                ref={moreButtonRef}
                href={isHomePage ? moreLink.href : `/${moreLink.href}`}
                className={styles.link}
                data-active={isMoreActive}
                data-more-open={moreTrayOpen}
                onClick={() => handleNavigate(moreLink.href)}
                {...navPointerProps}
              >
                {moreLink.label}
                <ChevronIcon open={moreTrayOpen} />
                {isMoreActive && (
                  <motion.span layoutId="nav-active-dot" className={styles.activeDot} />
                )}
              </Link>

              {/* Desktop hover tray */}
              <AnimatePresence>
                {moreTrayOpen && (
                  <motion.div
                    className={styles.moreTray}
                    initial={{ opacity: 0, y: -6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.97 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    onMouseEnter={openMoreTray}
                    onMouseLeave={() => closeMoreTray()}
                    role="menu"
                    aria-label="More links"
                  >
                    {moreSubLinks.map((sub) => {
                      const isCurrentPage = activeTrayHref === sub.href;
                      return (
                        <Link
                          key={sub.label}
                          href={isCurrentPage ? "#" : sub.href}
                          className={styles.trayLink}
                          data-active={isCurrentPage}
                          role="menuitem"
                          aria-current={isCurrentPage ? "page" : undefined}
                          onClick={(e) => {
                            if (isCurrentPage) e.preventDefault();
                            setMoreTrayOpen(false);
                          }}
                          onMouseEnter={() => setCursor("hover")}
                          onMouseLeave={resetCursor}
                        >
                          <span className={styles.trayLinkIcon}>
                            <GalleryIcon />
                          </span>
                          <span className={styles.trayLinkText}>
                            <span className={styles.trayLinkLabel}>{sub.label}</span>
                            <span className={styles.trayLinkDesc}>Photography collection</span>
                          </span>
                          {!isCurrentPage && <ArrowIcon />}
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </nav>

        {/* Actions */}
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.themeButton}
            onClick={openModal}
            aria-label="Open appearance settings"
            {...navPointerProps}
          >
            <ThemeGlyph />
          </button>

          <button
            type="button"
            className={styles.menuToggle}
            data-open={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            {...navPointerProps}
          >
            <span />
            <span />
          </button>
        </div>
      </motion.header>

      {/* ── Mobile full-screen menu ─────────────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={mobileMenuRef}
            className={styles.mobileMenu}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.19, 1, 0.22, 1] }}
          >
            {/* Inner sliding panels — overflow hidden clips them */}
            <div className={styles.mobilePanels}>

              {/* ── Main panel ─────────────────────────────────────────── */}
              <motion.div
                className={styles.mobilePanel}
                animate={{ x: mobilePanel === "main" ? "0%" : "-100%" }}
                transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
              >
                <motion.ul
                  className={styles.mobileList}
                  initial="hidden"
                  animate="visible"
                  variants={{
                    visible: { transition: { staggerChildren: 0.055, delayChildren: 0.12 } },
                  }}
                >
                  {primaryLinks.map((item) => {
                    const id = item.href.replace("#", "");
                    const isActive = effectiveActiveId === id;
                    const href = isHomePage ? item.href : `/${item.href}`;
                    return (
                      <motion.li
                        key={item.label}
                        variants={{
                          hidden: { opacity: 0, y: 20 },
                          visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
                        }}
                      >
                        <Link
                          href={href}
                          data-active={isActive}
                          onClick={() => handleNavigate(item.href)}
                        >
                          {item.label}
                        </Link>
                      </motion.li>
                    );
                  })}

                  {/* More — triggers sub-panel; show active indicator when on a More sub-page */}
                  {moreLink && (
                    <motion.li
                      variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
                      }}
                    >
                      <button
                        type="button"
                        className={styles.mobileMoreBtn}
                        data-active={isMoreActive}
                        onClick={() => setMobilePanel("more")}
                      >
                        {moreLink.label}
                        <span className={styles.mobileMoreArrow}>→</span>
                      </button>
                    </motion.li>
                  )}
                </motion.ul>

                <button
                  type="button"
                  className={styles.mobileThemeButton}
                  onClick={() => { setMenuOpen(false); openModal(); }}
                >
                  Appearance
                </button>
              </motion.div>

              {/* ── More sub-panel ─────────────────────────────────────── */}
              <motion.div
                className={`${styles.mobilePanel} ${styles.mobilePanelSub}`}
                animate={{ x: mobilePanel === "more" ? "0%" : "100%" }}
                transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
                aria-hidden={mobilePanel !== "more"}
              >
                {/* Back button */}
                <button
                  type="button"
                  className={styles.mobileBackBtn}
                  onClick={() => setMobilePanel("main")}
                >
                  <span className={styles.mobileBackArrow}>←</span>
                  Back
                </button>

                <motion.ul
                  className={styles.mobileSubList}
                  initial="hidden"
                  animate={mobilePanel === "more" ? "visible" : "hidden"}
                  variants={{
                    visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
                  }}
                >
                  {moreSubLinks.map((sub) => {
                    const isCurrentPage = activeTrayHref === sub.href;
                    return (
                      <motion.li
                        key={sub.label}
                        variants={{
                          hidden: { opacity: 0, x: 20 },
                          visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
                        }}
                      >
                        <Link
                          href={isCurrentPage ? "#" : sub.href}
                          className={styles.mobileSubLink}
                          data-active={isCurrentPage}
                          aria-current={isCurrentPage ? "page" : undefined}
                          onClick={(e) => {
                            if (isCurrentPage) e.preventDefault();
                            setMenuOpen(false);
                          }}
                        >
                          <span className={styles.mobileSubLinkIcon}>
                            <GalleryIcon />
                          </span>
                          <span className={styles.mobileSubLinkText}>
                            <span className={styles.mobileSubLinkLabel}>{sub.label}</span>
                            <span className={styles.mobileSubLinkDesc}>Photography collection</span>
                          </span>
                          {isCurrentPage && (
                            <span className={styles.mobileSubLinkCurrentDot} aria-hidden="true" />
                          )}
                        </Link>
                      </motion.li>
                    );
                  })}
                </motion.ul>
              </motion.div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ── Icons ────────────────────────────────────────────────────────────────────

function ThemeGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.2" />
      <path d="M8 1.75a6.25 6.25 0 0 1 0 12.5V1.75Z" fill="currentColor" />
    </svg>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <motion.svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      aria-hidden="true"
      className={styles.chevron}
      animate={{ rotate: open ? 180 : 0 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </motion.svg>
  );
}

function GalleryIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="5.2" height="5.2" rx="1" stroke="currentColor" strokeWidth="1.1" />
      <rect x="7.8" y="1" width="5.2" height="5.2" rx="1" stroke="currentColor" strokeWidth="1.1" />
      <rect x="1" y="7.8" width="5.2" height="5.2" rx="1" stroke="currentColor" strokeWidth="1.1" />
      <rect x="7.8" y="7.8" width="5.2" height="5.2" rx="1" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" className={styles.trayArrow}>
      <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
