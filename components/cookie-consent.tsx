"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { X } from "lucide-react";

const storageKey = "5xmedia_cookie_consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(window.localStorage.getItem(storageKey) !== "accepted");
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <aside
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 z-[70] mx-auto max-w-3xl rounded-lg border border-line bg-white p-4 shadow-premium sm:left-6 sm:right-auto sm:mx-0 sm:max-w-md"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold text-ink">Cookies on 5X Media</h2>
          <p className="mt-2 text-sm leading-6 text-neutral-600">
            We use essential cookies and may use analytics or advertising tools to
            improve the site and measure campaigns.
          </p>
          <Link
            href="/cookie-policy/"
            className="mt-2 inline-flex text-sm font-semibold text-electric"
          >
            Read cookie policy
          </Link>
        </div>
        <button
          type="button"
          aria-label="Close cookie notice"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-ink hover:bg-neutral-100"
          onClick={() => {
            window.localStorage.setItem(storageKey, "accepted");
            setVisible(false);
          }}
        >
          <X aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
      <button
        type="button"
        className="mt-4 w-full rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800"
        onClick={() => {
          window.localStorage.setItem(storageKey, "accepted");
          setVisible(false);
        }}
      >
        Accept Cookies
      </button>
    </aside>
  );
}
