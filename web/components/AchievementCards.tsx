"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { achievements, achievementsHeading } from "@/lib/site";
import { Accent, sectionTitleClass } from "@/components/ui";

/** ホームに出すのは先頭3枚。後ろの3枚は site.ts に残し、ここでは描かない。 */
const homeAchievements = achievements.slice(0, 3);

/** 折り返しで「多く」が行頭に残らないよう、直前の語と一体にする。文字は足さない。 */
function keepPhrase(text: string) {
  const glue = ["人材が多く在籍しています。", "高く、多くの"];
  const nodes: ReactNode[] = [];
  let rest = text;
  let key = 0;
  while (rest.length > 0) {
    const hit = glue
      .map((phrase) => ({ phrase, at: rest.indexOf(phrase) }))
      .filter((item) => item.at >= 0)
      .sort((a, b) => a.at - b.at)[0];
    if (!hit) {
      nodes.push(rest);
      break;
    }
    if (hit.at > 0) nodes.push(rest.slice(0, hit.at));
    nodes.push(
      <span key={key++} className="whitespace-nowrap">
        {hit.phrase}
      </span>,
    );
    rest = rest.slice(hit.at + hit.phrase.length);
  }
  return nodes;
}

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
      <ul ref={rootRef} className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-4">
        {homeAchievements.map((item, i) => (
          <li key={item.label} className="grid grid-cols-[4.75rem_1fr] items-center gap-x-3 rounded-site border border-line bg-white px-3 py-2 sm:flex sm:flex-col sm:items-center sm:px-3 sm:py-3">
            <span className="col-start-2 row-start-1 flex h-8 w-fit items-center whitespace-nowrap rounded-control bg-primary-dark px-3 text-xs font-bold leading-none text-white sm:col-auto sm:mx-auto">
              {item.label}
            </span>
            <p data-stat-number className="col-start-1 row-start-1 row-span-2 flex items-end justify-center text-primary-dark sm:row-auto sm:mt-2">
              {item.prefix ? <span className="mb-1 text-xl font-bold sm:text-2xl">{item.prefix}</span> : null}
              <span className="text-[30px] font-bold leading-none tabular-nums sm:text-7xl" style={{ minWidth: `${String(item.count).length}ch` }}>
                {live ? nums[i] : item.count}
              </span>
              {item.unit ? <span className="mb-0.5 ml-0.5 text-xs font-bold sm:mb-1 sm:text-lg">{item.unit}</span> : null}
            </p>
            {item.description && item.description.length > 0 ? (
              <p className="col-start-2 row-start-2 text-balance text-xs leading-relaxed text-muted sm:mt-2 sm:text-center">
                {keepPhrase(item.description.join(""))}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-center text-xs leading-relaxed text-muted">※令和8年3月31日時点、当組合調べ</p>
    </div>
  );
}
