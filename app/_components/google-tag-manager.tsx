"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const GTM_ID = "GTM-MGJJMQ79";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __sooclyGtmLoaded?: boolean;
  }
}

export function GoogleTagManager() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (navigator.webdriver) return;
    if (window.location.hostname !== "soocly.com" && window.location.hostname !== "www.soocly.com") return;
    if (document.querySelector('[data-not-found="true"], .not-found-page')) return;

    if (!window.__sooclyGtmLoaded) {
      window.__sooclyGtmLoaded = true;
      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer?.push(args);
      };
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
      document.head.appendChild(s);
    }
  }, [pathname]);

  return null;
}
