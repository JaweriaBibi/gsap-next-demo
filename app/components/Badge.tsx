"use client";
import React from "react";
function cn(...cls: Array<string | false | null | undefined>) {
  return cls.filter(Boolean).join(" ");
}
export function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("inline-flex items-center rounded-full bg-indigo-600/10 px-2.5 py-1 text-xs font-medium text-indigo-700", className)}>{children}</span>;
}