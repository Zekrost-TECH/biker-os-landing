export interface SiteConfig {
  whatsappPhone: string;
  whatsappMessage: string;
  whatsappUrl: string;
  apiUrl: string;
  adminUrl: string;
  turnstileSiteKey: string;
}

const env: Record<string, string | undefined> =
  typeof process !== "undefined" && process.env ? (process.env as Record<string, string | undefined>) : {};

const whatsappPhone = env.PUBLIC_WHATSAPP_PHONE ?? "573046701922";
const whatsappMessage = "Hola BikerOS, quiero crear mi club gratis.";

export const site: SiteConfig = {
  whatsappPhone,
  whatsappMessage,
  whatsappUrl: `https://api.whatsapp.com/send?phone=${whatsappPhone}&text=${encodeURIComponent(whatsappMessage)}`,
  apiUrl: env.PUBLIC_API_URL ?? "https://api.bikeros.co/api/v1",
  adminUrl: env.PUBLIC_ADMIN_URL ?? "https://admin.bikeros.co",
  turnstileSiteKey: env.PUBLIC_TURNSTILE_SITE_KEY ?? "",
};

export const WHATSAPP_URL = site.whatsappUrl;