"use client";
import React, { useEffect, useRef } from "react";
function cn(...cls: Array<string | false | null | undefined>) {
  return cls.filter(Boolean).join(" ");
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const { className, ...rest } = props;
  return (
    <input
      {...rest}
      className={cn("w-full rounded-xl border border-slate-200/70 bg-white/70 px-4 py-2.5 text-slate-900 shadow-sm outline-none placeholder:text-slate-400 backdrop-blur focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100", className)}
    />
  );
}