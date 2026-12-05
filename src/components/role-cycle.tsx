"use client";

import { useEffect, useState } from "react";

// Cycles once and settles (under 5s total, so no pause control is needed).
export function RoleCycle({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      setIndex((current) => {
        if (current >= roles.length - 2) clearInterval(timer);
        return Math.min(current + 1, roles.length - 1);
      });
    }, 1500);
    return () => clearInterval(timer);
  }, [roles.length]);

  return (
    <>
      <span className="sr-only">{roles.join(", ")}</span>
      <span className="role-cycle" aria-hidden="true">
        <span key={roles[index]} className="role-cycle-word">{roles[index]}</span>
      </span>
    </>
  );
}
