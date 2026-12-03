"use client";

import { useEffect } from "react";
import { APP_URL, GOOGLE_CLIENT_ID } from "@/lib/site";

/** Must match ONE_TAP_NONCE_COOKIE in the app (bill-pro-max-frontend src/pages/OneTapPage.tsx). */
const NONCE_COOKIE = "bpm_onetap_nonce";
const GSI_SRC = "https://accounts.google.com/gsi/client";

type GoogleId = {
  initialize(config: Record<string, unknown>): void;
  prompt(): void;
  cancel(): void;
};

declare global {
  interface Window {
    google?: { accounts: { id: GoogleId } };
  }
}

function randomNonce(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return btoa(String.fromCharCode(...bytes)).replace(/[+/=]/g, (c) => ({ "+": "-", "/": "_", "=": "" })[c]!);
}

async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Raw nonce in a 10-minute cookie the app can read: on .billpromax.com in production, host-only
 * on localhost (cookies there are shared across ports).
 */
function storeNonce(nonce: string) {
  const host = window.location.hostname;
  const domain = host.endsWith("billpromax.com") ? "; Domain=.billpromax.com" : "";
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${NONCE_COOKIE}=${encodeURIComponent(nonce)}; Path=/; Max-Age=600; SameSite=Lax${domain}${secure}`;
}

function loadScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = GSI_SRC;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("Google sign-in script failed to load"));
    document.head.appendChild(s);
  });
}

/**
 * Google One Tap: "Continue as …" for visitors signed in to Google. Picking an account sends the
 * ID token to the app's /auth/one-tap page, which signs them in with Supabase. Loads only after
 * the page is idle so it never competes with the first paint. Renders nothing.
 */
export default function GoogleOneTap() {
  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) return;
    let cancelled = false;

    const start = async () => {
      try {
        await loadScript();
        if (cancelled || !window.google) return;
        const nonce = randomNonce();
        storeNonce(nonce);
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          nonce: await sha256Hex(nonce),
          context: "signin",
          itp_support: true,
          use_fedcm_for_prompt: true,
          cancel_on_tap_outside: true,
          callback: ({ credential }: { credential?: string }) => {
            if (!credential) return;
            window.location.href = `${APP_URL}/auth/one-tap#credential=${encodeURIComponent(credential)}`;
          },
        });
        if (!cancelled) window.google.accounts.id.prompt();
      } catch {
        // No One Tap (blocked, offline): the Log in button still works.
      }
    };

    const timer = window.setTimeout(() => {
      if ("requestIdleCallback" in window) window.requestIdleCallback(() => void start());
      else void start();
    }, 2500);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.google?.accounts.id.cancel();
    };
  }, []);

  return null;
}
