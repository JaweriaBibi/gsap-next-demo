"use client";
import React from "react";
function cn(...cls: Array<string | false | null | undefined>) {
  return cls.filter(Boolean).join(" ");
}
export function GradientText({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn(
      "bg-gradient-to-r from-slate-900 via-indigo-900 to-purple-900 bg-clip-text text-transparent",
      className
    )}>
      {children}
    </span>
  );
}