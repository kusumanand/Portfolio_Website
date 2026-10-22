import { useEffect, useRef } from "react";

/**
 * Page-level motion: reveal-on-scroll, scroll progress, timeline line drawing,
 * hero background pause, magnetic CTAs and a minimal cursor. Everything is
 * skipped or simplified for reduced-motion and touch users.
 */
export default function Motion() {
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const doc = document;
    const root = doc.documentElement;
    root.classList.add("js");

    const reduced = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    const fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
    const cleanups: Array<() => void> = [];

    // Index staggered children that React did not already number.
    doc.querySelectorAll<HTMLElement>(".stagger").forEach((el) => {
      Array.from(el.children).forEach((child, i) => {
        const node = child as HTMLElement;
        if (!node.style.getPropertyValue("--i")) node.style.setProperty("--i", String(i));
      });
    });

    // Reveal once, then stay put.
    const targets = doc.querySelectorAll<HTMLElement>(".reveal,.stagger,section,.journey li");
    const show = (el: Element) => el.classList.add("in");
    if (!reduced) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
              show(entry.target);
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -15% 0px", threshold: 0.01 },
      );
      targets.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    } else {
      targets.forEach(show);
    }

    // Pause the hero background animation when it is off-screen.
    const hero = doc.getElementById("home");
    if (hero) {
      const heroObserver = new IntersectionObserver((entries) => {
        hero.classList.toggle("paused", !entries[0].isIntersecting);
      });
      heroObserver.observe(hero);
      cleanups.push(() => heroObserver.disconnect());
    }

    // Scroll progress and line drawing: one rAF-throttled handler.
    const bar = barRef.current;
    const draws = doc.querySelectorAll<HTMLElement>("[data-draw]");
    let ticking = false;
    const frame = () => {
      ticking = false;
      const y = window.scrollY;
      const max = root.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = `scaleX(${(max > 0 ? Math.min(1, y / max) : 0).toFixed(4)})`;
      if (max - y < 6) {
        targets.forEach((el) => {
          if (!el.classList.contains("in") && el.getBoundingClientRect().top < window.innerHeight) show(el);
        });
      }
      if (!reduced) {
        const vh = window.innerHeight;
        draws.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top > vh + 50) return;
          if (r.bottom < 0) {
            el.style.setProperty("--p", "1");
            return;
          }
          el.style.setProperty("--p", Math.max(0, Math.min(1, (vh * 0.65 - r.top) / r.height)).toFixed(3));
        });
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(frame);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    cleanups.push(() => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    });
    frame();

    // Magnetic CTAs and cursor ring (fine pointers, motion allowed).
    if (fine && !reduced) {
      const mags = Array.from(doc.querySelectorAll<HTMLElement>("[data-magnetic]"));
      let mx = 0;
      let my = 0;
      let magRaf = 0;
      const magTick = () => {
        magRaf = 0;
        mags.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.bottom < 0 || r.top > window.innerHeight) return;
          const dx = mx - (r.left + r.width / 2);
          const dy = my - (r.top + r.height / 2);
          const near = Math.abs(dx) < r.width / 2 + 60 && Math.abs(dy) < r.height / 2 + 50;
          el.style.transform = near ? `translate3d(${(dx * 0.12).toFixed(1)}px,${(dy * 0.2).toFixed(1)}px,0)` : "";
          el.classList.toggle("near", near);
        });
      };

      const cursor = doc.createElement("div");
      cursor.className = "cursor";
      cursor.setAttribute("aria-hidden", "true");
      cursor.innerHTML = "<i></i>";
      doc.body.appendChild(cursor);
      let cx = 0;
      let cy = 0;
      let tx = 0;
      let ty = 0;
      let curRaf = 0;
      let shown = false;
      const curTick = () => {
        curRaf = 0;
        cx += (tx - cx) * 0.25;
        cy += (ty - cy) * 0.25;
        cursor.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`;
        if (Math.abs(tx - cx) > 0.4 || Math.abs(ty - cy) > 0.4) curRaf = requestAnimationFrame(curTick);
      };
      const onMove = (event: PointerEvent) => {
        mx = event.clientX;
        my = event.clientY;
        tx = mx;
        ty = my;
        if (!magRaf) magRaf = requestAnimationFrame(magTick);
        if (!shown) {
          shown = true;
          cx = tx;
          cy = ty;
          cursor.classList.add("on");
        }
        if (!curRaf) curRaf = requestAnimationFrame(curTick);
        const target = event.target as Element | null;
        cursor.classList.toggle("big", Boolean(target?.closest("a,button,summary,.project,.cert,.skill-cat-card")));
      };
      const onLeave = () => {
        cursor.classList.remove("on");
        shown = false;
        mags.forEach((el) => {
          el.style.transform = "";
          el.classList.remove("near");
        });
      };
      doc.addEventListener("pointermove", onMove, { passive: true });
      root.addEventListener("mouseleave", onLeave);
      cleanups.push(() => {
        doc.removeEventListener("pointermove", onMove);
        root.removeEventListener("mouseleave", onLeave);
        cancelAnimationFrame(magRaf);
        cancelAnimationFrame(curRaf);
        cursor.remove();
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <div className="progress" aria-hidden="true">
      <i ref={barRef} />
    </div>
  );
}
