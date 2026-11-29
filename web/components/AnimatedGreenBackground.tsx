"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * ヒーローとフッターで共用する緑の動く背景。
 * 図形は文字の膜の後ろ。画面の外ではアニメーションを止める。
 */
export function AnimatedGreenBackground({
  scrim = "band",
  compact = false,
  variant = "default",
  children,
}: {
  /** band は中央の文字だけ。none は呼び出し側が文字の下に膜を置く。 */
  scrim?: "band" | "none";
  /** フッターは図形を少なくする。 */
  compact?: boolean;
  /** calm はヒーローだけ。フッターは default の明るい緑のまま。 */
  variant?: "default" | "calm";
  children?: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      el.classList.toggle("is-offscreen", !entry?.isIntersecting);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={root}
      aria-hidden="true"
      className={`green-field pointer-events-none absolute inset-0 overflow-hidden${variant === "calm" ? " green-field-calm" : ""}`}
    >
      <div className="hero-grid absolute inset-0" />
      <div className="hero-shapes absolute inset-0">
        <span className="hero-shape hero-shape-lg hero-circle hero-circle-a" />
        <span className="hero-shape hero-circle hero-circle-b" />
        <span className="hero-shape hero-circle hero-circle-c" />
        {compact ? null : <span className="hero-shape hero-circle hero-circle-d" />}
        <span className="hero-shape hero-round hero-round-a" />
        {compact ? null : <span className="hero-shape hero-round hero-round-b" />}
        <svg className="hero-shape hero-shape-lg hero-hex hero-hex-a" viewBox="0 0 100 100">
          <polygon points="50,4 93,28 93,72 50,96 7,72 7,28" fill="none" stroke="currentColor" />
        </svg>
        {compact ? null : (
          <svg className="hero-shape hero-hex hero-hex-b" viewBox="0 0 100 100">
            <polygon points="50,6 92,28 92,72 50,94 8,72 8,28" />
          </svg>
        )}
        {compact ? null : <span className="hero-shape hero-circle hero-circle-e" />}
        {compact ? null : <span className="hero-shape hero-round hero-round-c" />}
        <span className="hero-sweep absolute inset-0" />
      </div>
      {children}
      {scrim === "band" ? <div className="hero-scrim absolute inset-0" /> : null}
    </div>
  );
}
