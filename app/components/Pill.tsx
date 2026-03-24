
"use client";
import React, { useEffect, useRef } from "react";
function cn(...cls: Array<string | false | null | undefined>) {
  return cls.filter(Boolean).join(" ");
}

export function Pill({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("inline-flex items-center gap-2 rounded-full border border-slate-200/60 bg-white/70 px-3 py-1.5 text-sm text-slate-700 shadow-sm backdrop-blur", className)}>{children}</span>;
}