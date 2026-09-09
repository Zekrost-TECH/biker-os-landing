// ============================================================================
// Root layout — barra de progreso, nav, menú móvil, contenido y footer
// ============================================================================

import { html, type ElurTemplate } from "@elurjs/core";
import { island } from "@elurjs/kit";
import type { LayoutProps } from "@elurjs/kit";
import ScrollProgress from "../islands/ScrollProgress";
import Nav from "../islands/Nav";
import ScrollReveal from "../islands/ScrollReveal";
import SpeedInsights from "../islands/SpeedInsights";
import { site } from "./_data/site";

const signupCta = (label: string, className: string) => html`
  <a href="/crear-club" class="${className}" data-cta-signup>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M19 8v6"/>
      <path d="M22 11h-6"/>
    </svg>
    <span>${label}</span>
  </a>
`;

const whatsappCta = (label: string, className: string, showIcon = true) => html`
  <a href="${site.whatsappUrl}" class="${className}" data-cta-whatsapp target="_blank" rel="noopener noreferrer">
    ${showIcon ? html`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/>
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1Z"/>
      <path d="M14 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1Z"/>
      <path d="M9.5 13.5c.5 1 1.5 1.5 2.5 1.5s2-.5 2.5-1.5"/>
    </svg>` : null}
    <span>${label}</span>
  </a>
`;

const nav = html`
  <nav class="nav" id="nav">
    <div class="container">
      <a href="/" class="nav-logo" aria-label="BikerOS inicio">
        <img src="/images/BikerOS_Imagotipo_Negativo.webp" alt="BikerOS" width="196" height="58" />
      </a>
      <div class="nav-links">
        <a href="#funcionalidades">Funcionalidades</a>
        <a href="#como-funciona">Cómo funciona</a>
        <a href="#precios">Precios</a>
        <a href="#faq">FAQ</a>
      </div>
      <div class="nav-cta">
        <a href="#precios" class="btn btn-ghost">Ver planes</a>
        ${signupCta("Crear mi club", "btn btn-primary")}
        <button class="mobile-menu-toggle" id="mobileMenuToggle" aria-label="Abrir menú" aria-expanded="false" aria-controls="mobileMenu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
  </nav>
`;

const mobileMenu = html`
  <div class="mobile-menu" id="mobileMenu">
    <a href="#funcionalidades" class="mobile-link">Funcionalidades</a>
    <a href="#como-funciona" class="mobile-link">Cómo funciona</a>
    <a href="#precios" class="mobile-link">Precios</a>
    <a href="#faq" class="mobile-link">FAQ</a>
    ${signupCta("Crear mi club gratis", "btn btn-primary")}
  </div>
`;

const footer = html`
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="/" class="nav-logo" aria-label="BikerOS inicio">
            <img src="/images/BikerOS_Imagotipo_Negativo.webp" loading="lazy" alt="BikerOS" width="196" height="58" />
          </a>
          <p>El sistema operativo para clubs de motos en Colombia. Organiza rodadas, protege a tu manada y construye el legado de tu club.</p>
          <div class="footer-social">
            <a href="${site.whatsappUrl}" aria-label="WhatsApp" data-cta-whatsapp target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/>
              </svg>
            </a>
          </div>
        </div>
        <div class="footer-col">
          <h3>Producto</h3>
          <ul>
            <li><a href="#funcionalidades">Funcionalidades</a></li>
            <li><a href="#como-funciona">Cómo funciona</a></li>
            <li><a href="#precios">Precios</a></li>
            <li><a href="#faq">Preguntas frecuentes</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h3>Legal</h3>
          <ul>
            <li><a href="https://politica-de-privacidad.bikeros.co/">Política de privacidad</a></li>
            <li><a href="https://politica-de-privacidad.bikeros.co/">Términos de servicio</a></li>
            <li><a href="https://politica-de-privacidad.bikeros.co/">Tratamiento de datos</a></li>
            <li><a href="https://politica-eliminar-cuenta.bikeros.co/">Eliminar cuenta</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h3>Contacto</h3>
          <ul>
            <li><a href="${site.whatsappUrl}" data-cta-whatsapp target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li><a href="mailto:contacto@zekrost.com">contacto@zekrost.com</a></li>
            <li><a href="https://zekrost.com" target="_blank" rel="noopener noreferrer">Zekrost</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2026 Zekrost. Todos los derechos reservados.</p>
        <p>Hecho en Colombia con pasión por el motociclismo.</p>
      </div>
    </div>
  </footer>
`;

export default function LandingLayout({ children }: LayoutProps): ElurTemplate {
  return html`
    <div class="scroll-progress" id="scrollProgress"></div>
    <noscript>
      <style>
        .reveal { opacity: 1 !important; transform: none !important; }
        .hero-visual .phone-screen img { opacity: 1 !important; }
        .hero-visual .phone-screen picture:not(:first-child) { display: none; }
      </style>
    </noscript>
    ${nav}
    ${mobileMenu}
    <main id="main-content">
      ${children}
    </main>
    ${footer}
    ${island("ScrollProgress", ScrollProgress, {}, "load", { ssr: false })}
    ${island("Nav", Nav, {}, "load", { ssr: false })}
    ${island("ScrollReveal", ScrollReveal, {}, "idle", { ssr: false })}
    ${island("SpeedInsights", SpeedInsights, {}, "idle", { ssr: false })}
  `;
}
