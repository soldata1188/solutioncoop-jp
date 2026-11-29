import Link from "next/link";
import { Chunks } from "@/components/KeepWords";
import { CONTACT_HREF } from "@/lib/site";

/**
 * トップのヒーロー。背景はサイトの緑のグラデーション（イラストは使わない）。
 * 文字は白。CTA はバナーの外、直下の明るい帯に置く。
 */
export function HomeHero() {
  return (
    <>
      <section data-hero className="hero-banner relative overflow-hidden text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <span className="hero-blob hero-blob-a" />
          <span className="hero-blob hero-blob-b" />
          <span className="hero-blob hero-blob-c" />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[36rem] flex-col items-center px-4 py-8 text-center sm:py-9 md:py-10">
          <h1 className="w-full">
            <span className="block text-[11px] font-bold leading-none tracking-[0.14em] text-white sm:text-sm sm:tracking-[0.2em]">
              <Chunks parts={["技能実習生・", "育成就労・", "特定技能、"]} />
            </span>
            <span className="mt-3 block text-[1.65rem] font-black leading-[1.25] tracking-tight text-white sm:mt-4 sm:text-4xl sm:leading-[1.2] md:text-[2.75rem]">
              <Chunks parts={["外国人採用を", "適正な監理で支えます。"]} />
            </span>
          </h1>

          <p className="mt-4 max-w-[30rem] text-sm font-medium leading-[1.8] text-white sm:mt-5 sm:text-base">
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
        </div>
      </section>

      <section aria-label="お問い合わせ" className="bg-pale">
        <div className="mx-auto grid w-full max-w-xl grid-cols-1 gap-3 px-4 py-6 sm:grid-cols-2 sm:py-8">
          <Link
            href={CONTACT_HREF}
            prefetch={false}
            className="relative flex min-h-16 w-full items-center justify-center rounded-control bg-cta px-2 py-3 text-center font-black text-ink no-underline transition-colors hover:bg-cta-hover sm:min-h-[4.5rem]"
          >
            <span className="flex flex-col items-center leading-tight">
              <span className="text-[13px] sm:text-base">
                <Chunks parts={["受入れを", "検討する"]} />
              </span>
              <span className="mt-1 text-[11px] font-bold sm:text-xs">無料相談・お問い合わせ</span>
            </span>
            <span aria-hidden="true" className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 text-sm leading-none sm:right-3 sm:text-lg">
              →
            </span>
          </Link>
          <Link
            href="/#for-workers"
            prefetch={false}
            className="flex min-h-16 w-full flex-col items-center justify-center rounded-control border border-primary-darker bg-primary-darker px-2 py-3 text-center font-black leading-tight text-white no-underline transition-colors hover:bg-primary-dark sm:min-h-[4.5rem]"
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
