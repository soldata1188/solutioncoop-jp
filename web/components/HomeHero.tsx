import Link from "next/link";
import { Chunks } from "@/components/KeepWords";
import { achievements, CONTACT_HREF } from "@/lib/site";

function achievement(label: string) {
  return achievements.find((item) => item.label === label);
}

const clientStat = achievement("受入れ企業数");
const termStat = achievement("技能実習生受入れ実績");
const awardStat = achievement("大阪府知事表彰");

/**
 * トップのヒーロー。背景は深い緑から紺へのグラデーション。
 * 数字は site.ts に既にある確認済みの表記だけを出す。
 * CTA はバナーの外、直下の明るい帯に置く。
 */
export function HomeHero() {
  const indicators = [
    clientStat ? { value: `${clientStat.count}${clientStat.unit ?? ""}`, label: clientStat.label } : null,
    termStat ? { value: `${termStat.count}${termStat.unit ?? ""}`, label: termStat.label } : null,
    awardStat
      ? { value: `${awardStat.prefix ?? ""}${awardStat.count}${awardStat.unit ?? ""}`, label: awardStat.label }
      : null,
  ].filter((item): item is { value: string; label: string } => item !== null);

  return (
    <>
      <section data-hero className="hero-banner relative overflow-hidden text-white">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
        <svg aria-hidden="true" className="hero-wave pointer-events-none absolute inset-x-0 bottom-0 h-14 w-[200%]" viewBox="0 0 2880 80" preserveAspectRatio="none">
          <path d="M0 48 C 180 16 360 16 540 48 S 900 80 1080 48 S 1440 16 1440 48" fill="none" stroke="white" strokeWidth="1" />
          <path d="M1440 48 C 1620 16 1800 16 1980 48 S 2340 80 2520 48 S 2880 16 2880 48" fill="none" stroke="white" strokeWidth="1" />
        </svg>

        <div className="relative z-10 mx-auto flex w-full max-w-[40rem] flex-col items-center px-4 py-9 text-center sm:py-11 md:py-12">
          <h1 className="hero-rise w-full">
            <span className="block text-[11px] font-bold leading-none tracking-[0.16em] text-white/80 sm:text-sm sm:tracking-[0.2em]">
              <Chunks parts={["技能実習生・", "育成就労・", "特定技能、"]} />
            </span>
            <span className="mt-4 block text-[1.7rem] font-black leading-[1.35] tracking-tight text-white sm:mt-5 sm:text-4xl sm:leading-[1.25] md:text-[2.75rem]">
              <Chunks parts={["外国人採用を", "適正な監理で支えます。"]} />
            </span>
          </h1>

          <p className="hero-rise hero-rise-2 mt-5 max-w-[32rem] text-sm font-medium leading-[1.9] text-white/95 sm:mt-6 sm:text-base">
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

          <ul className="hero-rise hero-rise-3 mt-6 flex max-w-full flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:mt-7">
            {indicators.map((item) => (
              <li key={item.label} className="inline-flex items-baseline gap-1.5 whitespace-nowrap text-white/90">
                <span className="text-sm font-bold tracking-normal text-white sm:text-base">{item.value}</span>
                <span className="text-xs font-medium">{item.label}</span>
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
