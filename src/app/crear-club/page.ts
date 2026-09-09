// ============================================================================
// /crear-club — formulario de registro self-service (validación + Turnstile)
// La lógica la cablea el island `SignupForm`
// ============================================================================

import { html, type ElurTemplate } from "@elurjs/core";
import { island } from "@elurjs/kit";
import { raw } from "@elurjs/kit/content";
import type { PageMetadata } from "@elurjs/kit";
import SignupForm from "../../islands/SignupForm";
import { site } from "../_data/site";

const checkIcon =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

const benefits = [
  { title: "21 días gratis", text: "Plan Prueba completo: 15 miembros y 5 eventos al mes, sin costo." },
  { title: "Sin tarjeta de crédito", text: "Pagas solo si decides quedarte, con tarjeta, Nequi o PSE." },
  { title: "App móvil + panel web", text: "SOS en tiempo real, GPS en vivo y organización de rodadas desde el día 1." },
  { title: "Cancela cuando quieras", text: "Sin contratos de permanencia. Conservas tus datos en modo lectura." },
];

export const generateMetadata = (): PageMetadata => ({
  title: "Crea tu club gratis — BikerOS",
  description:
    "Crea tu club en BikerOS gratis por 21 días, sin tarjeta de crédito. Invita a tu manada, organiza tu primera rodada y rueda seguro.",
  canonical: "https://bikeros.co/crear-club",
  robots: "index, follow",
  openGraph: {
    type: "website",
    title: "Crea tu club gratis — BikerOS",
    description:
      "Crea tu club en BikerOS gratis por 21 días, sin tarjeta de crédito. Invita a tu manada, organiza tu primera rodada y rueda seguro.",
    url: "https://bikeros.co/crear-club",
    image: "https://bikeros.co/images/og-image.png",
  },
  twitter: {
    card: "summary_large_image",
    title: "Crea tu club gratis — BikerOS",
    description: "Crea tu club en BikerOS gratis por 21 días, sin tarjeta de crédito.",
    image: "https://bikeros.co/images/og-image.png",
  },
  other: {
    "og:site_name": "BikerOS",
    "og:locale": "es_CO",
  },
});

export default function CrearClubPage(): ElurTemplate {
  const benefitsHtml = benefits.map(
    (b) => html`
      <li class="signup-benefit">
        <div class="signup-benefit-icon">${raw(checkIcon)}</div>
        <div>
          <strong>${b.title}</strong>
          <span>${b.text}</span>
        </div>
      </li>
    `,
  );

  return html`
  <main class="signup-page">
    <section class="signup-hero">
      <div class="container">
        <span class="section-label">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>
          </svg>
          Empieza gratis
        </span>
        <h1>Crea tu club y rueda <span class="highlight">en 2 minutos</span></h1>
        <p>
          Prueba BikerOS <strong>21 días gratis</strong>, sin tarjeta de crédito. Invita a tu manada,
          organiza la primera rodada y decide después si te quedas.
        </p>
      </div>
    </section>

    <section class="signup-form-section">
      <div class="container signup-grid">
        <div class="signup-benefits">
          <h3>Todo lo que incluye tu prueba</h3>
          <ul>
            ${benefitsHtml}
          </ul>
        </div>

        <form id="signupForm" class="signup-card" novalidate>
          <h2>Crear mi club</h2>
          <p class="signup-sub">Completa tus datos y quédate listo para la primera rodada.</p>

          <div class="form-group" data-field="clubName">
            <label for="clubName">Nombre del club</label>
            <input type="text" id="clubName" name="clubName" placeholder="Ej: Iron Biker's Cartagena" autocomplete="organization" />
            <p class="field-error" id="err-clubName" hidden></p>
          </div>

          <div class="form-group" data-field="city">
            <label for="city">Ciudad <span class="optional">(opcional)</span></label>
            <input type="text" id="city" name="city" placeholder="Ej: Cartagena" maxlength="100" autocomplete="address-level2" />
          </div>

          <div class="form-group" data-field="adminName">
            <label for="adminName">Tu nombre</label>
            <input type="text" id="adminName" name="adminName" placeholder="Ej: Carlos Herrera" autocomplete="name" />
            <p class="field-error" id="err-adminName" hidden></p>
          </div>

          <div class="form-group" data-field="email">
            <label for="email">Email del administrador</label>
            <input type="email" id="email" name="email" placeholder="capitan@club.co" autocomplete="email" />
            <p class="field-error" id="err-email" hidden></p>
          </div>

          <div class="form-group" data-field="password">
            <label for="password">Contraseña</label>
            <input type="password" id="password" name="password" placeholder="Mínimo 8 caracteres" autocomplete="new-password" />
            <p class="field-error" id="err-password" hidden></p>
          </div>

          ${site.turnstileSiteKey ? html`
            <div class="form-group turnstile-wrap">
              <div id="turnstileContainer"></div>
            </div>
          ` : null}

          <div id="formError" class="form-error" role="alert" hidden></div>

          <button type="submit" id="submitBtn" class="btn btn-lg btn-primary btn-block" disabled>
            Crear mi club gratis
          </button>

          <p class="signup-note">
            Al crear tu club aceptas nuestra <a href="https://politica-de-privacidad.bikeros.co/" target="_blank" rel="noopener noreferrer">Política de privacidad</a>.
            Solo usamos tu email para proteger tu cuenta: nunca vemos los datos de tu tarjeta.
          </p>
        </form>
      </div>

      <div class="container">
        <div class="signup-meta reveal">
          <span class="signup-meta-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>
            21 días de prueba gratis
          </span>
          <span class="signup-meta-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            Sin tarjeta de crédito
          </span>
          <span class="signup-meta-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            Cancela cuando quieras
          </span>
        </div>
      </div>
    </section>
  </main>
  ${island("SignupForm", SignupForm, {
    apiUrl: site.apiUrl,
    adminUrl: site.adminUrl,
    turnstileSiteKey: site.turnstileSiteKey,
  }, "load", { ssr: false })}
  `;
}
