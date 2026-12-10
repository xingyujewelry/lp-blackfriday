"use client";

import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { useModal } from "./ModalContext";

export function EventButton({
  children = "Entrar agora no grupo VIP",
  className = "",
  style,
}: {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const { open } = useModal();

  return (
    <button
      type="button"
      onClick={open}
      className={`group relative inline-flex items-center justify-center overflow-hidden px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-pine transition-all duration-500 hover:brightness-110 sm:px-10 sm:text-sm lg:px-11 lg:py-[1.1rem] animate-cta-pulse ${className}`}
      style={{
        background:
          "linear-gradient(135deg, #b9802c 0%, #f3cf72 48%, #c99437 100%)",
        boxShadow: "inset 0 0 0 1px rgba(255, 236, 190, 0.55)",
        ...style,
      }}
    >
      <span className="relative z-10 inline-flex items-center gap-1.5">
        {children}
        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden />
      </span>
    </button>
  );
}
