"use client";

import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  markLeadTracked,
  trackLead,
  waitForFbq,
} from "../lib/meta-pixel";
import {
  WA_URL_STORAGE_KEY,
  WHATSAPP_URL_FALLBACK,
} from "../lib/whatsapp-config";

export function EventButton({
  children = "Entrar agora no grupo VIP",
  className = "",
  style,
}: {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    if (loading) return;
    setLoading(true);

    let whatsappUrl: string = WHATSAPP_URL_FALLBACK;

    try {
      const res = await fetch("/api/click", { method: "POST" });
      if (res.ok) {
        const data = (await res.json()) as { url?: string };
        if (data.url) whatsappUrl = data.url;
      }
    } catch {
      /* fallback para o link principal */
    }

    try {
      sessionStorage.setItem(WA_URL_STORAGE_KEY, whatsappUrl);
    } catch {
      /* ignore */
    }

    const fired = trackLead();
    if (fired) {
      markLeadTracked();
    } else {
      waitForFbq(() => {
        if (trackLead()) markLeadTracked();
      });
    }

    router.push("/obrigado");
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      className={`group relative inline-flex items-center justify-center overflow-hidden px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-pine transition-all duration-500 hover:brightness-110 disabled:cursor-wait disabled:opacity-80 sm:px-10 sm:text-sm lg:px-11 lg:py-[1.1rem] ${loading ? "" : "animate-cta-pulse"} ${className}`}
      style={{
        background:
          "linear-gradient(135deg, #b9802c 0%, #f3cf72 48%, #c99437 100%)",
        boxShadow: "inset 0 0 0 1px rgba(255, 236, 190, 0.55)",
        ...style,
      }}
    >
      <span className="relative z-10 inline-flex items-center gap-1.5">
        {loading ? "Abrindo…" : children}
        {loading ? null : (
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden />
        )}
      </span>
    </button>
  );
}