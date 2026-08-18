// ============================================================================
// Layout data — estilos inline, links de head (favicons, manifest) y
// marcadores de disponibilidad de JS
// ============================================================================

import type { PageDataLoad } from "@deijose/nix-js-kit";
import { getInlineCss } from "./lib/inline-css";
import { site } from "./_data/site";
import { faqItems } from "./_data/faq";

export const load: PageDataLoad = async () => {
  const inlineCss = await getInlineCss();
  const safeCss = inlineCss.replace(/<\/style>/gi, "<\\/style>");

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  // Marca disponibilidad de JS: el scroll-reveal solo oculta contenido cuando
  // JS está activo (sin JS todo se ve).
  const headScripts = [
    "document.documentElement.classList.add('js')",
    `<script type="application/ld+json">${JSON.stringify({
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "BikerOS",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, iOS, Android",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "COP",
        description: "Plan de prueba gratuito de 21 días",
      },
      publisher: {
        "@type": "Organization",
        name: "Zekrost",
        url: "https://zekrost.com",
        email: "contacto@zekrost.com",
      },
      description:
        "Plataforma SaaS multi-club para gestión de rodadas, tracking GPS en vivo y emergencias SOS para clubs de motociclismo en Colombia.",
      inLanguage: "es-CO",
      url: "https://bikeros.co",
    })}</script>`,
    `<script type="application/ld+json">${JSON.stringify(faqSchema)}</script>`,
    `<script type="application/ld+json">${JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Zekrost",
      url: "https://zekrost.com",
      logo: "https://bikeros.co/images/BikerOS_Imagotipo_Negativo.webp",
      email: "contacto@zekrost.com",
      contactPoint: {
        "@type": "ContactPoint",
        email: "contacto@zekrost.com",
        contactType: "customer support",
        availableLanguage: "Spanish",
      },
    })}</script>`,
    `<script type="application/ld+json">${JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "BikerOS",
      url: "https://bikeros.co",
      inLanguage: "es-CO",
      publisher: {
        "@type": "Organization",
        name: "Zekrost",
        url: "https://zekrost.com",
      },
    })}</script>`,
  ];

  const headLinks = [
    `<style>${safeCss}</style>`,
    '<link rel="canonical" href="https://bikeros.co" />',
    // Fonts críticas del hero (mitigan layout shift por swap de fuentes)
    '<link rel="preload" as="font" type="font/woff2" href="/fonts/exo-2-latin-800-normal.woff2" crossorigin />',
    '<link rel="preload" as="font" type="font/woff2" href="/fonts/exo-2-latin-700-normal.woff2" crossorigin />',
    '<link rel="preload" as="font" type="font/woff2" href="/fonts/exo-2-latin-600-normal.woff2" crossorigin />',
    '<link rel="preload" as="font" type="font/woff2" href="/fonts/GlacialIndifference-Regular.woff2" crossorigin />',
    '<link rel="preload" as="font" type="font/woff2" href="/fonts/GlacialIndifference-Bold.woff2" crossorigin />',
    // Favicons
    '<link rel="apple-touch-icon" sizes="57x57" href="/ico/apple-icon-57x57.png" />',
    '<link rel="apple-touch-icon" sizes="60x60" href="/ico/apple-icon-60x60.png" />',
    '<link rel="apple-touch-icon" sizes="72x72" href="/ico/apple-icon-72x72.png" />',
    '<link rel="apple-touch-icon" sizes="76x76" href="/ico/apple-icon-76x76.png" />',
    '<link rel="apple-touch-icon" sizes="114x114" href="/ico/apple-icon-114x114.png" />',
    '<link rel="apple-touch-icon" sizes="120x120" href="/ico/apple-icon-120x120.png" />',
    '<link rel="apple-touch-icon" sizes="144x144" href="/ico/apple-icon-144x144.png" />',
    '<link rel="apple-touch-icon" sizes="152x152" href="/ico/apple-icon-152x152.png" />',
    '<link rel="apple-touch-icon" sizes="180x180" href="/ico/apple-icon-180x180.png" />',
    '<link rel="icon" type="image/png" sizes="192x192" href="/ico/android-icon-192x192.png" />',
    '<link rel="icon" type="image/png" sizes="32x32" href="/ico/favicon-32x32.png" />',
    '<link rel="icon" type="image/png" sizes="96x96" href="/ico/favicon-96x96.png" />',
    '<link rel="icon" type="image/png" sizes="16x16" href="/ico/favicon-16x16.png" />',
    '<link rel="manifest" href="/ico/manifest.json" />',
    '<meta name="msapplication-TileColor" content="#ffffff" />',
    '<meta name="msapplication-TileImage" content="/ico/ms-icon-144x144.png" />',
    '<meta name="theme-color" content="#ffffff" />',
    // OpenGraph
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="BikerOS" />',
    '<meta property="og:title" content="BikerOS — El sistema operativo para clubes de motos en Colombia" />',
    '<meta property="og:description" content="Organiza rodadas, rastrea a tu manada con GPS en vivo y responde a emergencias SOS. Todo tu club en una sola plataforma." />',
    '<meta property="og:url" content="https://bikeros.co" />',
    '<meta property="og:locale" content="es_CO" />',
    '<meta property="og:image" content="https://bikeros.co/images/og-image.png" />',
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:type" content="image/png" />',
    // Twitter
    '<meta name="twitter:card" content="summary_large_image" />',
    '<meta name="twitter:title" content="BikerOS — El sistema operativo para clubes de motos en Colombia" />',
    '<meta name="twitter:description" content="Organiza rodadas, rastrea a tu manada con GPS en vivo y responde a emergencias SOS." />',
    '<meta name="twitter:image" content="https://bikeros.co/images/og-image.png" />',
  ];

  return { headScripts, headLinks, site };
};