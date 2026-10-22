import { useCallback, useEffect, useRef, useState } from "react";
import { navItems, profile } from "@/data/profile";
import { CloseIcon, MenuIcon } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const indRef = useRef<HTMLSpanElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  const closeMenu = useCallback(() => {
    setOpen(false);
    menuBtnRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    const raf = requestAnimationFrame(onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Track the section in view
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Slide underline to active link
  useEffect(() => {
    const move = () => {
      const nav = navRef.current;
      const ind = indRef.current;
      if (!nav || !ind) return;
      const link = nav.querySelector<HTMLAnchorElement>('a[aria-current="true"]');
      if (!link || !link.offsetWidth) {
        ind.classList.remove("on");
        return;
      }
      ind.style.transform = `translateX(${link.offsetLeft + 8}px) scaleX(${link.offsetWidth - 16})`;
      ind.classList.add("on");
    };
    move();
    window.addEventListener("resize", move);
    document.fonts?.ready.then(move);
    return () => window.removeEventListener("resize", move);
  }, [active]);

  // Drawer accessibility
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (!open) return;
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 60);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        return;
      }
      if (event.key !== "Tab" || !drawerRef.current) return;
      const focusable = drawerRef.current.querySelectorAll<HTMLElement>("a,button");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const media = window.matchMedia("(min-width:940px)");
    const onMedia = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    media.addEventListener("change", onMedia);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKey);
      media.removeEventListener("change", onMedia);
    };
  }, [open, closeMenu]);

  const current = (id: string) => (active === id ? ("true" as const) : undefined);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className={`site-header${scrolled ? " scrolled" : ""}`}>
        <div className="wrap head-in">
          <a className="brand" href="#home" aria-label={`${profile.name}, home`}>
            <div className="monogram" aria-hidden="true">
              <span>KA</span>
            </div>
            <div className="brand-text">
              <span className="brand-name">{profile.name}</span>
              <span className="brand-role">Software Developer</span>
            </div>
          </a>
          <nav className="nav-links" ref={navRef} aria-label="Primary">
            <span className="ind" ref={indRef} aria-hidden="true" />
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`} aria-current={current(item.id)}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="head-actions">
            <a className="btn btn-primary btn-sm header-cta" href="#contact">
              <span>Let&apos;s Talk</span>
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path
                  d="M3 11L11 3M11 3H5M11 3V9"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <button
              ref={menuBtnRef}
              className="menu-btn"
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="drawer"
              onClick={() => setOpen(true)}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <div className="drawer-backdrop" onClick={closeMenu} />
      <aside className="drawer" id="drawer" ref={drawerRef} aria-label="Menu" aria-hidden={!open} inert={!open}>
        <div className="drawer-top">
          <div className="brand">
            <div className="monogram" aria-hidden="true">
              <span>KA</span>
            </div>
            <span className="brand-name">{profile.name}</span>
          </div>
          <button ref={closeBtnRef} className="menu-btn" type="button" aria-label="Close menu" onClick={closeMenu}>
            <CloseIcon />
          </button>
        </div>
        {navItems.map((item) => (
          <a
            key={item.id}
            className="dl"
            href={`#${item.id}`}
            aria-current={current(item.id)}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <div className="drawer-actions">
          <a className="btn btn-primary" href="#contact" onClick={() => setOpen(false)}>
            Let&apos;s Talk →
          </a>
          <a className="btn btn-secondary" href={profile.resumeUrl} download>
            Download Resume
          </a>
        </div>
      </aside>
    </>
  );
}
