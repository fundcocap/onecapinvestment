"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "onecap-cookie-consent";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let alreadyChosen = false;
    try {
      alreadyChosen = Boolean(localStorage.getItem(STORAGE_KEY));
    } catch {
      alreadyChosen = false;
    }
    if (!alreadyChosen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reading localStorage (an external system) on mount to decide initial visibility
      setVisible(true);
    }
  }, []);

  function choose(value: "accepted" | "rejected") {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // ignore storage errors (private browsing, etc.)
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-white px-6 py-5 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-text-secondary leading-relaxed">
          We use cookies to improve your experience on our site. By clicking
          &quot;Accept&quot;, you consent to our use of cookies. See our{" "}
          <Link href="/cookies-policy" className="font-semibold text-brand hover:underline">
            Cookies Policy
          </Link>{" "}
          for details.
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            type="button"
            onClick={() => choose("rejected")}
            className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-dark hover:bg-surface transition-colors"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:brightness-95 transition-all"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
