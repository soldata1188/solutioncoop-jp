"use client";

import { useEffect, useRef, useState } from "react";
import { achievements, achievementsHeading } from "@/lib/site";
import { Accent, sectionTitleClass } from "@/components/ui";

/** ホームに出すのは先頭3枚。後ろの3枚は site.ts に残し、ここでは描かない。 */
const homeAchievements = achievements.slice(0, 3);

/**
 * ホームの実績3枚。文言は最終値のまま描き、動きを減らす設定では数えない。
 * 画面に入ったあとだけ、数字を約1秒で数える。幅は桁数で確保する。
 */
export function AchievementCards() {
  const rootRef = useRef<HTMLUListElement>(null);
  const [live, setLive] = useState(false);
  const [nums, setNums] = useState(() => homeAchievements.map((item) => item.count));

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let played = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (played || !entries.some((entry) => entry.isIntersecting)) return;
        played = true;
        io.disconnect();
        setLive(true);
        const duration = 1000;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setNums(homeAchievements.map((item) => Math.round(eased * item.count)));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        setNums(homeAchievements.map(() => 0));
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.35 },
    );
    io.observe(root);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const highlight = achievementsHeading.highlight;

  return (
    <div>
      <div className="mb-8 text-center">
        <p aria-hidden="true" className="mb-4 flex items-center justify-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
        </p>
        <h2 id="stats-title" className={sectionTitleClass}>
          {achievementsHeading.lines.map((line) => {
            const at = highlight ? line.indexOf(highlight) : -1;
            return (
              <span key={line} className="block">
                {at === -1 ? (
                  line
                ) : (
                  <>
                    {line.slice(0, at)}
                    <Accent>{line.slice(at, at + highlight!.length)}</Accent>
                    {line.slice(at + highlight!.length)}
                  </>
                )}
              </span>
            );
          })}
        </h2>
      </div>
      <ul ref={rootRef} className="grid grid-cols-3 items-stretch gap-2 sm:gap-4">
        {homeAchievements.map((item, i) => (
          <li key={item.label} className="flex h-full flex-col items-center rounded-site border border-line bg-white px-2 py-4 text-center sm:px-4 sm:py-6">
            <span className="inline-flex max-w-full items-center justify-center rounded-control bg-primary-dark px-2 py-1.5 text-xs font-bold leading-snug text-white sm:px-4 sm:text-sm">
              {item.label}
            </span>
            <p className="mt-4 flex items-end justify-center text-primary-dark sm:mt-6">
              {item.prefix ? <span className="mb-1 text-xl font-bold sm:text-2xl">{item.prefix}</span> : null}
              <span className="text-[30px] font-bold leading-none tabular-nums sm:text-7xl" style={{ minWidth: `${String(item.count).length}ch` }}>
                {live ? nums[i] : item.count}
              </span>
              {item.unit ? <span className="mb-0.5 ml-0.5 text-xs font-bold sm:mb-1 sm:text-lg">{item.unit}</span> : null}
            </p>
            {item.description && item.description.length > 0 ? (
              <p className="mt-3 max-w-full text-center text-xs leading-relaxed text-muted sm:mt-4 sm:text-sm">
                {item.description.map((line, index) => (
                  <span key={line}>
                    {index > 0 ? <br /> : null}
                    {line}
                  </span>
                ))}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-center text-xs leading-relaxed text-muted">※令和8年3月31日時点、当組合調べ</p>
    </div>
  );
}
