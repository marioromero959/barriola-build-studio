// Google Analytics 4. Se activa solo si VITE_GA_ID (ej. G-XXXXXXXXXX) está definido en el build.
const GA_ID = (import.meta.env.VITE_GA_ID as string | undefined) || "G-7GB2C56TQP";

type GtagArgs = unknown[];
declare global {
  interface Window {
    dataLayer: GtagArgs[];
    gtag?: (...args: GtagArgs) => void;
  }
}

export const analyticsEnabled = Boolean(GA_ID);

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (!GA_ID || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}

export function trackPageView(path: string) {
  if (!GA_ID || typeof window.gtag !== "function") return;
  window.gtag("event", "page_view", {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}

function labelFor(a: HTMLAnchorElement): { name: string; params: Record<string, unknown> } | null {
  const href = a.getAttribute("href") ?? "";
  if (href.startsWith("https://wa.me") || href.includes("api.whatsapp.com")) {
    return { name: "click_whatsapp", params: { link_text: a.textContent?.trim() || "icono" } };
  }
  if (href.startsWith("tel:")) return { name: "click_telefono", params: { link_url: href } };
  if (href.startsWith("mailto:")) return { name: "click_email", params: { link_url: href } };
  if (href.includes("instagram.com")) return { name: "click_instagram", params: { link_url: href } };
  if (href.includes("google.com/maps")) return { name: "click_mapa", params: { link_url: href } };
  return null;
}

export function initAnalytics() {
  if (!GA_ID || window.gtag) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: GtagArgs) {
    window.dataLayer.push(args);
  };
  window.gtag("js", new Date());
  // page_view se manda a mano para no duplicarlo y para cubrir cambios de ruta.
  window.gtag("config", GA_ID, { send_page_view: false, anonymize_ip: true });

  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(s);

  document.addEventListener(
    "click",
    (e) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a) return;
      const ev = labelFor(a as HTMLAnchorElement);
      if (ev) trackEvent(ev.name, ev.params);
    },
    true,
  );
}
