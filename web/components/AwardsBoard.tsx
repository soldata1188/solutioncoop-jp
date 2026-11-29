"use client";

import { useEffect, useRef, useState } from "react";
import { awardCards, type AwardCard } from "@/lib/awards";

/** 1枚ずつ送る。2件以上でドットと前後ボタンが出る。 */
function perView(): number {
  return 1;
}

function AwardFace({ item }: { item: AwardCard }) {
  if (!item.image) {
    return (
      <div className="flex h-full flex-col items-center justify-center bg-primary px-5 py-8 text-center text-white">
        <p className="text-xl font-black leading-snug sm:text-2xl">{item.title}</p>
      </div>
    );
  }
  return (
    <img
      src={item.image.src}
      alt={item.image.alt}
      width={item.image.width}
      height={item.image.height}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover"
      style={{ objectPosition: item.image.position ?? "center" }}
    />
  );
}

/** 活動情報と同じページ送り。1件のときは送りボタンを出さない。自動では動かさない。 */
export function AwardsBoard() {
  const scroller = useRef<HTMLUListElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(() => Math.max(1, Math.ceil(awardCards.length / perView())));
  const single = awardCards.length <= 1;

  useEffect(() => {
    const el = scroller.current;
    if (!el || single) return;
    const sync = () => {
      const count = perView();
      const total = Math.max(1, Math.ceil(awardCards.length / count));
      const width = Math.max(el.clientWidth, 1);
      const current = Math.round(el.scrollLeft / width);
      setPages(total);
      setPage(Math.min(Math.max(current, 0), total - 1));
    };
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    el.addEventListener("scroll", sync, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", sync);
    };
  }, [single]);

  function go(next: number) {
    const el = scroller.current;
    if (!el) return;
    const total = Math.max(1, Math.ceil(awardCards.length / perView()));
    const clamped = Math.min(Math.max(next, 0), total - 1);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: clamped * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
    setPage(clamped);
  }

  return (
    <div className="min-w-0">
      <ul
        ref={scroller}
        tabIndex={single ? undefined : 0}
        aria-label="表彰・受賞実績"
        className={`flex w-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${single ? "justify-center" : "snap-x snap-mandatory overflow-x-auto"}`}
      >
        {awardCards.map((item) => (
          <li key={item.id} className="box-border w-full shrink-0 snap-start px-2">
            <article className="flex h-full flex-col overflow-hidden rounded-site border border-line bg-white shadow-card">
              <div className="aspect-[4/3]">
                <AwardFace item={item} />
              </div>
              <div className="flex flex-1 flex-col px-4 py-4 text-center">
                <h3 className="text-base font-bold leading-snug text-ink sm:text-lg">{item.title}</h3>
                {item.caption !== item.title ? <p className="mt-2 text-sm leading-relaxed text-muted">{item.caption}</p> : null}
              </div>
            </article>
          </li>
        ))}
      </ul>
      {pages > 1 ? (
        <div className="mt-6 flex min-h-11 items-center justify-center gap-4">
          <button
            type="button"
            aria-label="前の表彰"
            disabled={page <= 0}
            onClick={() => go(page - 1)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-primary bg-white text-xl leading-none text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark disabled:cursor-not-allowed disabled:opacity-40"
          >
            ‹
          </button>
          <div className="flex items-center gap-1" role="group" aria-label="表彰のページ">
            {Array.from({ length: pages }, (_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`${index + 1}ページ目`}
                aria-current={index === page ? "true" : undefined}
                onClick={() => go(index)}
                className="inline-flex h-5 w-5 items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark"
              >
                <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${index === page ? "bg-primary-dark" : "border border-primary bg-white"}`} />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="次の表彰"
            disabled={page >= pages - 1}
            onClick={() => go(page + 1)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-primary bg-white text-xl leading-none text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark disabled:cursor-not-allowed disabled:opacity-40"
          >
            ›
          </button>
        </div>
      ) : null}
    </div>
  );
}
