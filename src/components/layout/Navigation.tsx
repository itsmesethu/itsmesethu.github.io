"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { portfolioData } from "@/lib/data";
import { useActiveSection } from "@/lib/hooks/useActiveSection";
import { useFocusTrap } from "@/lib/hooks/useFocusTrap";
import { useIntro } from "@/components/layout/IntroContext";
import { scrollToTarget } from "@/lib/lenisStore";
import { useTheme } from "@/theme/ThemeProvider";
import { useCursor } from "@/components/layout/CursorContext";
import { LogoMark } from "@/components/ui/LogoMark";
import styles from "./Navigation.module.scss";

const links = portfolioData.hero.navigation.filter((item) => !item.isTop);
const sectionIds = links.map((item) => item.href.replace("#", ""));

export function Navigation() {
  const { phase } = useIntro();
  const { openModal } = useTheme();
  const { setCursor, resetCursor } = useCursor();
  const activeId = useActiveSection(sectionIds);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);
  const hideTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useFocusTrap(mobileMenuRef, menuOpen);

  useEffect(() => {
    const HIDE_THRESHOLD = 80;   // must scroll at least this far before hiding kicks in
    const SCROLL_DELTA = 6;      // minimum downward movement per event to trigger hide

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      if (y < HIDE_THRESHOLD) {
        // Always visible near the top
        setHidden(false);
      } else if (y > lastScrollY.current + SCROLL_DELTA) {
        // Scrolling down — hide
        setHidden(true);
      } else if (y < lastScrollY.current - 2) {
        // Scrolling up even a little — reveal
        setHidden(false);
      }

      lastScrollY.current = y;
    };

    // Reveal when mouse enters the top 56px of the viewport
    const onMouseMove = (e: MouseEvent) => {
      if (e.clientY < 56) {
        setHidden(false);
      }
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

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleNavigate = (href: string) => {
    setMenuOpen(false);
    if (!href) {
      scrollToTarget(0);
      return;
    }
    scrollToTarget(href);
  };

  const introVisible = phase === "revealed";
  // Never hide while mobile menu is open or during intro
  const navHidden = introVisible && hidden && !menuOpen;

  const navPointerProps = useMemo(
    () => ({
      onMouseEnter: () => setCursor("hover"),
      onMouseLeave: () => resetCursor(),
    }),
    [setCursor, resetCursor],
  );

  return (
    <>
      <motion.header
        className={styles.nav}
        data-scrolled={scrolled}
        data-hidden={navHidden}
        initial={{ opacity: 0, y: -24 }}
        animate={
          !introVisible
            ? {}
            : navHidden
            ? { opacity: 0, y: -80 }
            : { opacity: 1, y: 0 }
        }
        transition={{
          duration: navHidden ? 0.4 : 0.65,
          ease: [0.16, 1, 0.3, 1],
          delay: introVisible && !navHidden && !scrolled ? 0.15 : 0,
        }}
      >
        <button
          type="button"
          className={styles.logo}
          onClick={() => handleNavigate("")}
          aria-label="Back to top"
          {...navPointerProps}
        >
          <LogoMark />
        </button>

        <nav className={styles.links} aria-label="Primary">
          {links.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = activeId === id;
            return (
              <button
                key={item.label}
                type="button"
                className={styles.link}
                data-active={isActive}
                onClick={() => handleNavigate(item.href)}
                {...navPointerProps}
              >
                {item.label}
                {isActive && (
                  <motion.span layoutId="nav-active-dot" className={styles.activeDot} />
                )}
              </button>
            );
          })}
        </nav>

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
            <motion.ul
              className={styles.mobileList}
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
            >
              {links.map((item) => (
                <motion.li
                  key={item.label}
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
                  }}
                >
                  <button type="button" onClick={() => handleNavigate(item.href)}>
                    {item.label}
                  </button>
                </motion.li>
              ))}
            </motion.ul>
            <button
              type="button"
              className={styles.mobileThemeButton}
              onClick={() => {
                setMenuOpen(false);
                openModal();
              }}
            >
              Appearance
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function ThemeGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.2" />
      <path d="M8 1.75a6.25 6.25 0 0 1 0 12.5V1.75Z" fill="currentColor" />
    </svg>
  );
}


