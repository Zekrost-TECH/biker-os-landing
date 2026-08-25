// ============================================================================
// Showcase — SOS, rodadas y panel web con capturas dentro de un teléfono
// ============================================================================

import { html, type NixTemplate } from "@deijose/nix-js";
import { raw } from "@deijose/nix-js-kit/content";
import { responsiveImg } from "../lib/responsive-img";

const checkIcon =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

export function Showcase(): NixTemplate {
  const sosShot = responsiveImg({
    src: "/images/screenshots/sos.webp",
    alt: "Pantalla de emergencia SOS en BikerOS",
    width: 413,
    height: 918,
    widths: [343, 480, 640, 686, 800],
    sizes: "(max-width: 1024px) 260px, 260px",
    class: "active",
  });
  const eventosShot = responsiveImg({
    src: "/images/screenshots/eventos.webp",
    alt: "Lista de rodadas en BikerOS",
    width: 343,
    height: 762,
    widths: [343, 480, 640, 686, 800],
    sizes: "(max-width: 1024px) 260px, 260px",
    class: "active",
  });
  const panelShot = responsiveImg({
    src: "/images/screenshots/panel_admin.webp",
    alt: "Dashboard de BikerOS",
    width: 343,
    height: 762,
    widths: [343, 480, 640, 686, 800],
    sizes: "(max-width: 1024px) 260px, 260px",
    class: "active",
  });

  return html`
  <section class="showcase" id="showcase">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-label">Experiencia</div>
        <h2>La app que tu manada necesita, con el panel que tú necesitas</h2>
        <p>Los pilotos usan la app móvil. Los administradores usan el panel web. Todo está conectado para que tu club funcione como un reloj.</p>
      </div>
      <div class="showcase-item reveal">
        <div class="showcase-content">
          <h3>SOS en segundos, no en minutos</h3>
          <p>En una emergencia, cada segundo cuenta. BikerOS envía tu ubicación GPS exacta, tipo de sangre, alergias y contacto de emergencia a toda la manada, con un solo toque.</p>
          <ul class="showcase-list">
            <li>${raw(checkIcon)} 6 tipos de emergencia predefinidos</li>
            <li>${raw(checkIcon)} Ubicación GPS en tiempo real</li>
            <li>${raw(checkIcon)} Historial de alertas activas y resueltas</li>
          </ul>
        </div>
        <div class="showcase-visual">
          <div class="phone">
            <div class="phone-notch"></div>
            <div class="phone-screen">
              ${sosShot}
            </div>
          </div>
          <div class="showcase-badge danger">
            <span class="card-title">Alerta activa</span>
            <p>Daniela G. · Sin gasolina</p>
          </div>
        </div>
      </div>
      <div class="showcase-item reverse reveal">
        <div class="showcase-content">
          <h3>Todas las rodadas, organizadas</h3>
          <p>Olvídate de los "¿a qué hora salimos?" y los "¿quién va a la barredora?". Crea eventos con punto de encuentro, dificultad, RSVP, roles y asistentes confirmados.</p>
          <ul class="showcase-list">
            <li>${raw(checkIcon)} Calendario de rodadas con filtros</li>
            <li>${raw(checkIcon)} RSVP con roles: líder, sweep, rider</li>
            <li>${raw(checkIcon)} Checklist e inventario de rodada</li>
          </ul>
        </div>
        <div class="showcase-visual">
          <div class="phone">
            <div class="phone-notch"></div>
            <div class="phone-screen">
              ${eventosShot}
            </div>
          </div>
          <div class="showcase-badge cyan">
            <span class="card-title">Próxima rodada</span>
            <p>Volcán del Totumo · 5 asistentes</p>
          </div>
        </div>
      </div>
      <div class="showcase-item reveal">
        <div class="showcase-content">
          <h3>Panel web para administradores</h3>
          <p>Gestiona miembros, rutas, eventos, puntos de apoyo y suscripciones desde una interfaz profesional. Toma decisiones con datos reales.</p>
          <ul class="showcase-list">
            <li>${raw(checkIcon)} Panel con las cifras de tu club</li>
            <li>${raw(checkIcon)} Crea rutas con paradas en el mapa</li>
            <li>${raw(checkIcon)} Pagos y facturación sin enredos</li>
          </ul>
        </div>
        <div class="showcase-visual">
          <div class="phone">
            <div class="phone-notch"></div>
            <div class="phone-screen">
              ${panelShot}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  `;
}
