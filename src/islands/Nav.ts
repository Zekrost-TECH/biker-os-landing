// ============================================================================
// Nav island — sticky nav, menú móvil, link activo por scroll y scroll suave
// No renderiza nada: cablea el comportamiento sobre el markup estático
// ============================================================================

import { html } from "@deijose/nix-js";

function Nav() {
  const nav = document.getElementById("nav");
  if (!nav) return html``;

  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 50);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  // Diferir el toggle inicial al siguiente frame para evitar forced reflow
  // durante la hidratación (el layout aún no está estable).
  requestAnimationFrame(() => requestAnimationFrame(onScroll));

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

  toggle?.addEventListener("click", () => {
    setMenuOpen(!menu?.classList.contains("open"));
  });

  menu?.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu?.classList.contains("open")) {
      setMenuOpen(false);
      toggle?.focus();
    }
  });

  // ── Link activo por scroll (IntersectionObserver evita forced reflow) ──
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
  }

  // ── Scroll suave con offset del nav ──
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || href.length < 2) return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });

  return html``;
}

export default Nav;