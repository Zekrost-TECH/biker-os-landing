// ============================================================================
// Landing page — todas las secciones
// ============================================================================

import { html } from "@elurjs/core";
import type { PageMetadata } from "@elurjs/kit";
import { SvgDefs } from "./_components/SvgDefs";
import { Hero } from "./_components/Hero";
import { Marquee } from "./_components/Marquee";
import { Stats } from "./_components/Stats";
import { Problem } from "./_components/Problem";
import { Features } from "./_components/Features";
import { Showcase } from "./_components/Showcase";
import { HowItWorks } from "./_components/HowItWorks";
import { Pricing } from "./_components/Pricing";
import { Security } from "./_components/Security";
import { Faq } from "./_components/Faq";
import { FinalCta } from "./_components/FinalCta";

export const generateMetadata = (): PageMetadata => ({
  title: "BikerOS — El sistema operativo para clubes de motos en Colombia",
  description:
    "BikerOS es la plataforma SaaS para clubs de motos en Colombia. Organiza rodadas, rastrea a tu manada en tiempo real y responde a emergencias SOS con un solo toque.",
  canonical: "https://bikeros.co",
  openGraph: {
    type: "website",
    title: "BikerOS — El sistema operativo para clubes de motos en Colombia",
    description:
      "Organiza rodadas, rastrea a tu manada con GPS en vivo y responde a emergencias SOS. Todo tu club en una sola plataforma.",
    url: "https://bikeros.co",
    image: "https://bikeros.co/images/og-image.png",
    imageWidth: 1200,
    imageHeight: 630,
  },
  twitter: {
    card: "summary_large_image",
    title: "BikerOS — El sistema operativo para clubes de motos en Colombia",
    description: "Organiza rodadas, rastrea a tu manada con GPS en vivo y responde a emergencias SOS.",
    image: "https://bikeros.co/images/og-image.png",
  },
  other: {
    "og:site_name": "BikerOS",
    "og:locale": "es_CO",
  },
});

export default function HomePage() {
  return html`
    ${SvgDefs()}
    ${Hero()}
    ${Marquee()}
    ${Stats()}
    ${Problem()}
    ${Features()}
    ${Showcase()}
    ${HowItWorks()}
    ${Pricing()}
    ${Security()}
    ${Faq()}
    ${FinalCta()}
  `;
}