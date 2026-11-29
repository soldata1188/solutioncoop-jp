"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Chunks, NoBreak } from "@/components/KeepWords";
import { achievements, CONTACT_HREF } from "@/lib/site";

function achievement(label: string) {
  return achievements.find((item) => item.label === label);
}

const clientStat = achievement("受入れ企業数");
const termStat = achievement("技能実習生受入れ実績");
const awardStat = achievement("大阪府知事表彰");

/** 表示中の数字。HTML の初期値は最終値。動きは画面に入ってから。 */
function CountUp({ value }: { value: number }) {
  const [shown, setShown] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let started = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting || started) return;
      started = true;
      observer.disconnect();
      const duration = 1000;
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - (1 - t) ** 3;
        setShown(Math.round(eased * value));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      setShown(0);
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  const width = String(value).length >= 2 ? "min-w-[2ch]" : "min-w-[1ch]";
  return (
    <span ref={ref} data-count={value} className={`hero-count ${width}`}>
      {shown}
    </span>
  );
}

/**
 * トップのヒーロー。ブランド緑から明るいティール、空の青へ。
 * 数字は site.ts に既にある確認済みの表記だけを出す。
 * CTA はバナーの外、直下の明るい帯に置く。
 */
export function HomeHero() {
  const indicators = [
    clientStat ? { count: clientStat.count, prefix: "", unit: clientStat.unit ?? "", label: clientStat.label } : null,
    termStat ? { count: termStat.count, prefix: "", unit: termStat.unit ?? "", label: termStat.label } : null,
    awardStat
      ? { count: awardStat.count, prefix: awardStat.prefix ?? "", unit: awardStat.unit ?? "", label: awardStat.label }
      : null,
  ].filter((item): item is { count: number; prefix: string; unit: string; label: string } => item !== null);

  return (
    <>
      <section data-hero className="hero-banner relative overflow-hidden text-white">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="hero-shapes pointer-events-none absolute inset-0">
          <span className="hero-shape hero-shape-lg hero-circle hero-circle-a" />
          <span className="hero-shape hero-circle hero-circle-b" />
          <span className="hero-shape hero-circle hero-circle-c" />
          <span className="hero-shape hero-circle hero-circle-d" />
          <span className="hero-shape hero-round hero-round-a" />
          <span className="hero-shape hero-round hero-round-b" />
          <svg className="hero-shape hero-shape-lg hero-hex hero-hex-a" viewBox="0 0 100 100">
            <polygon points="50,4 93,28 93,72 50,96 7,72 7,28" fill="none" stroke="currentColor" strokeWidth="3" />
          </svg>
          <svg className="hero-shape hero-hex hero-hex-b" viewBox="0 0 100 100">
            <polygon points="50,6 92,28 92,72 50,94 8,72 8,28" />
          </svg>
          <span className="hero-sweep absolute inset-0" />
        </div>
        <svg aria-hidden="true" className="hero-wave pointer-events-none absolute inset-x-0 bottom-0 h-14 w-[200%]" viewBox="0 0 2880 80" preserveAspectRatio="none">
          <path d="M0 48 C 180 16 360 16 540 48 S 900 80 1080 48 S 1440 16 1440 48" fill="none" stroke="white" strokeWidth="1" />
          <path d="M1440 48 C 1620 16 1800 16 1980 48 S 2340 80 2520 48 S 2880 16 2880 48" fill="none" stroke="white" strokeWidth="1" />
        </svg>
        <div aria-hidden="true" className="hero-scrim pointer-events-none absolute inset-0" />

        <div className="relative z-10 mx-auto flex w-full max-w-[40rem] flex-col items-center px-4 py-9 text-center sm:py-11 md:py-12">
          <h1 className="w-full">
            <span className="hero-in block text-[11px] font-bold leading-none tracking-[0.16em] text-white sm:text-sm sm:tracking-[0.2em]">
              <Chunks parts={["技能実習生・", "育成就労・", "特定技能、"]} />
            </span>
            <span className="mt-4 block text-[1.7rem] font-black leading-[1.35] tracking-tight text-white sm:mt-5 sm:text-4xl sm:leading-[1.25] md:text-[2.75rem]">
              <span className="hero-in hero-in-2 inline-block">
                <NoBreak>外国人採用を</NoBreak>
              </span>
              <wbr />
              <span className="hero-in hero-in-3 inline-block">
                <NoBreak>
                  <span className="hero-accent">適正な監理</span>
                  で支えます。
                </NoBreak>
              </span>
            </span>
          </h1>

          <p className="hero-in hero-in-4 mt-5 max-w-[32rem] text-sm font-medium leading-[1.9] text-white/95 sm:mt-6 sm:text-base">
            <span className="block">
              <span className="inline-block">実習生の受入れから</span>
              <span className="inline-block">育成就労・特定技能への移行まで、</span>
            </span>
            <span className="mt-1 block">
              <span className="inline-block">83社の実績とノウハウで、</span>
              <span className="inline-block">貴社の外国人材活用を</span>
              <span className="inline-block">トータルサポートいたします。</span>
            </span>
          </p>

          <ul className="hero-in hero-in-5 mt-6 flex max-w-full flex-wrap items-center justify-center gap-x-5 gap-y-3 sm:mt-7">
            {indicators.map((item) => (
              <li key={item.label} className="inline-flex items-baseline gap-1.5 whitespace-nowrap text-white/90">
                <span className="hero-stat text-[1.65rem] font-black leading-none tracking-normal sm:text-[2rem]">
                  {item.prefix}
                  <CountUp value={item.count} />
                  {item.unit}
                </span>
                <span className="text-xs font-medium text-white">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="お問い合わせ" className="bg-[#F7F8F7]">
        <div className="mx-auto grid w-full max-w-xl grid-cols-1 gap-3 px-4 py-5 sm:grid-cols-2 sm:py-6">
          <Link
            href={CONTACT_HREF}
            prefetch={false}
            className="relative flex min-h-16 w-full items-center justify-center rounded-control bg-primary px-3 py-3 text-center font-bold text-white no-underline transition-colors hover:bg-primary-dark sm:min-h-[4.5rem]"
          >
            <span className="flex flex-col items-center leading-tight">
              <span className="text-[13px] sm:text-base">
                <Chunks parts={["受入れを", "検討する"]} />
              </span>
              <span className="mt-1 text-[11px] font-bold sm:text-xs">無料相談・お問い合わせ</span>
            </span>
            <span aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm leading-none sm:text-lg">
              →
            </span>
          </Link>
          <Link
            href="/#for-workers"
            prefetch={false}
            className="flex min-h-16 w-full flex-col items-center justify-center rounded-control border border-primary-dark bg-white px-3 py-3 text-center font-bold leading-tight text-primary-dark no-underline transition-colors hover:bg-pale sm:min-h-[4.5rem]"
          >
            <span className="text-[13px] sm:text-base">24時間相談窓口</span>
            <span className="mt-1 text-[11px] font-bold sm:text-xs">
              <Chunks parts={["実習生・", "外国人材の方はこちら"]} />
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
