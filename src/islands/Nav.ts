// ============================================================================
// Nav island — sticky nav, menú móvil, link activo por scroll y scroll suave
// No renderiza nada: cablea el comportamiento sobre el markup estático
// ============================================================================

import { html, effect } from "@elurjs/core";

function Nav() {
  effect(() => {
    const nav = document.getElementById("nav");
    if (!nav) return;

    const cleanups: Array<() => void> = [];

    // ── Sticky nav on scroll ──
    const onScroll = () => {
      nav.classList.toggle("scrolled", window.scrollY > 50);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    requestAnimationFrame(() => requestAnimationFrame(onScroll));
    cleanups.push(() => window.removeEventListener("scroll", onScroll));

    // ── Menú móvil ──
    const toggle = document.getElementById("mobileMenuToggle") as HTMLButtonElement | null;
    const menu = document.getElementById("mobileMenu");

    const setMenuOpen = (open: boolean) => {
      if (!menu) return;
      menu.classList.toggle("open", open);
      document.body.style.overflow = open ? "hidden" : "";
      toggle?.setAttribute("aria-expanded", String(open));
      toggle?.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    };

    const onToggleClick = () => {
      setMenuOpen(!menu?.classList.contains("open"));
    };
    toggle?.addEventListener("click", onToggleClick);
    cleanups.push(() => toggle?.removeEventListener("click", onToggleClick));

    const mobileLinks = Array.from(menu?.querySelectorAll(".mobile-link") ?? []);
    const onLinkClick = () => setMenuOpen(false);
    mobileLinks.forEach((link) => link.addEventListener("click", onLinkClick));
    cleanups.push(() => mobileLinks.forEach((link) => link.removeEventListener("click", onLinkClick)));

    const onKeydown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu?.classList.contains("open")) {
        setMenuOpen(false);
        toggle?.focus();
      }
    };
    document.addEventListener("keydown", onKeydown);
    cleanups.push(() => document.removeEventListener("keydown", onKeydown));

    // ── Link activo por scroll (IntersectionObserver) ──
    const sections = Array.from(document.querySelectorAll("section[id]"));
    const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>(".nav-links a"));
    const setActive = (id: string) => {
      navLinks.forEach((link) => {
        link.style.color = link.getAttribute("href") === `#${id}` ? "var(--accent)" : "";
      });
    };
    if ("IntersectionObserver" in window && sections.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id") ?? "";
              setActive(id);
            }
          }
        },
        { rootMargin: "-40% 0px -55% 0px" },
      );
      sections.forEach((s) => observer.observe(s));
      cleanups.push(() => observer.disconnect());
    }

    // ── Scroll suave con offset del nav ──
    const smoothLinks = Array.from(document.querySelectorAll('a[href^="#"]'));
    const onSmoothClick = (e: Event) => {
      const link = e.currentTarget as HTMLAnchorElement;
      const href = link.getAttribute("href");
      if (!href || href.length < 2) return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: "smooth" });
    };
    smoothLinks.forEach((link) => link.addEventListener("click", onSmoothClick));
    cleanups.push(() => smoothLinks.forEach((link) => link.removeEventListener("click", onSmoothClick)));

    return () => cleanups.forEach((fn) => fn());
  });

  return html``;
}

export default Nav;
