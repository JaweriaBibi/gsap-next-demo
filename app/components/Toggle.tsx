"use client";
import React, { useEffect, useRef } from "react";
function cn(...cls: Array<string | false | null | undefined>) {
  return cls.filter(Boolean).join(" ");
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label?: string }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn("inline-flex items-center gap-2 rounded-full border px-2 py-1", checked ? "border-indigo-500 bg-indigo-50 text-indigo-700" : "border-slate-300 bg-white text-slate-600")}
    >
      <span className={cn("h-4 w-4 rounded-full", checked ? "bg-indigo-600" : "bg-slate-300")} />
      <span className="text-sm">{label ?? (checked ? "On" : "Off")}</span>
    </button>
  );
}