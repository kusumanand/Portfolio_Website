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

  // Compact, blurred header once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    const raf = requestAnimationFrame(onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Track the section in view.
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
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Slide the underline to the active link.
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
      ind.style.transform = `translateX(${link.offsetLeft + 10}px) scaleX(${link.offsetWidth - 20})`;
      ind.classList.add("on");
    };
    move();
    window.addEventListener("resize", move);
    document.fonts?.ready.then(move);
    return () => window.removeEventListener("resize", move);
  }, [active]);

  // Drawer: scroll lock, focus handling, Escape, focus trap, close on desktop.
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (!open) return;
    // The drawer is still visibility:hidden on the first frame, so wait before moving focus.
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
    const media = window.matchMedia("(min-width:1180px)");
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
            {profile.name}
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
            <a className="btn btn-primary btn-sm" href={profile.resumeUrl} download>
              Download Resume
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
          <b>Menu</b>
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
        <a className="btn btn-primary" href={profile.resumeUrl} download>
          Download Resume
        </a>
      </aside>
    </>
  );
}
