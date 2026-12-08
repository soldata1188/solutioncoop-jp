import Link from "next/link";
import {
  TOPIC_CATEGORIES,
  TOPIC_SECTION,
  topicDateLabel,
  topicIsNew,
  topicsByCategory,
  type TopicArticle,
  type TopicCategory,
} from "@/lib/topics";

const serif = {
  fontFamily: '"Yu Mincho", YuMincho, "Hiragino Mincho ProN", "Noto Serif JP", "MS PMincho", serif',
} as const;

/** 白文字とのコントラストはいずれも 4.5:1 以上。サイトの緑・金・青の系統に揃えた識別色 */
const CATEGORY_COLOR: Record<TopicCategory, string> = {
  育成就労: "#036C2E",
  特定技能: "#1257B0",
  技能実習: "#6B5A00",
  "法改正・行政": "#3D4A6B",
  業界動向: "#0F5C5A",
};

/**
 * 主な出典。OTIT の表示名は 2026-12-08 に https://www.otit.go.jp/ を開き、
 * ページの標題が「外国人技能実習機構」だったため、その名称を使う。
 */
export const TOPIC_OFFICIAL_SOURCES = [
  { name: "出入国在留管理庁", url: "https://www.moj.go.jp/isa/" },
  { name: "厚生労働省", url: "https://www.mhlw.go.jp/" },
  { name: "外国人技能実習機構", url: "https://www.otit.go.jp/" },
] as const;

export function TopicsMasthead({ date }: { date: string }) {
  return (
    <header className="border-b-4 border-ink bg-white px-4 py-5 sm:px-6 sm:py-6">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="min-w-0">
          <p className="text-[12px] font-bold tracking-[0.14em] text-primary-dark">公的発表の要約</p>
          <h1 className="mt-1 text-[36px] leading-none text-ink sm:text-[52px]" style={serif}>
            {TOPIC_SECTION}
          </h1>
          <p className="mt-3 max-w-[40rem] text-[14px] leading-relaxed text-body sm:text-[15px]">
            育成就労・特定技能・技能実習について、官公庁が公表した内容を分野ごとに整理しています。組合の活動報告は
            <Link href="/news" className="mx-1 font-bold text-primary-dark underline underline-offset-2">
              活動情報
            </Link>
            です。
          </p>
        </div>
        <p className="text-left sm:text-right">
          <span className="block text-[12px] font-bold tracking-wide text-muted">掲載日</span>
          <time dateTime={date} className="mt-1 block text-[22px] leading-none text-ink sm:text-[26px]" style={serif}>
            {topicDateLabel(date)}
          </time>
        </p>
      </div>
    </header>
  );
}

export function TopicTabs() {
  return (
    <nav aria-label="カテゴリ" className="border-b border-black/10 bg-white">
      <ul className="flex gap-2 overflow-x-auto px-4 py-2 sm:px-6">
        {TOPIC_CATEGORIES.map((category) => {
          const count = topicsByCategory(category).length;
          const color = CATEGORY_COLOR[category];
          return (
            <li key={category} className="shrink-0">
              <a
                href={`#topic-${category}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border bg-white px-3 text-[13px] font-bold no-underline hover:bg-strip"
                style={{ borderColor: color, color }}
              >
                <span aria-hidden="true" className="size-2.5 rounded-full" style={{ background: color }} />
                {category}
                <span className="text-[12px] font-normal text-muted">{count}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function Pattern({ category }: { category: TopicCategory }) {
  const common = { stroke: "#fff", strokeOpacity: 0.28, fill: "none" } as const;
  if (category === "育成就労") {
    return (
      <g>
        {Array.from({ length: 6 }, (_, i) => (
          <circle key={i} cx={20 + (i % 3) * 70} cy={24 + Math.floor(i / 3) * 56} r="16" {...common} />
        ))}
      </g>
    );
  }
  if (category === "特定技能") {
    return (
      <g>
        {Array.from({ length: 5 }, (_, i) => (
          <path key={i} d={`M0 ${18 + i * 22}H200`} {...common} />
        ))}
        {Array.from({ length: 4 }, (_, i) => (
          <path key={`v${i}`} d={`M${30 + i * 48} 0V120`} {...common} />
        ))}
      </g>
    );
  }
  if (category === "技能実習") {
    return (
      <g>
        {Array.from({ length: 8 }, (_, i) => (
          <path key={i} d={`M${-20 + i * 28} 0L${20 + i * 28} 120`} {...common} />
        ))}
      </g>
    );
  }
  if (category === "法改正・行政") {
    return (
      <g>
        {Array.from({ length: 5 }, (_, i) => (
          <rect key={i} x={16 + i * 36} y="16" width="14" height="88" fill="#fff" fillOpacity="0.14" />
        ))}
      </g>
    );
  }
  return (
    <g>
      <circle cx="150" cy="60" r="46" {...common} />
      <circle cx="150" cy="60" r="28" {...common} />
      <circle cx="36" cy="28" r="18" {...common} />
    </g>
  );
}

function MarkIcon({ category }: { category: TopicCategory }) {
  const props = { fill: "none", stroke: "#fff", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (category === "育成就労") {
    return (
      <g {...props}>
        <path d="M12 20c0-6 4-10 8-10s8 4 8 10" />
        <path d="M20 10V4" />
        <path d="M8 20h24" />
      </g>
    );
  }
  if (category === "特定技能") {
    return (
      <g {...props}>
        <circle cx="20" cy="14" r="6" />
        <path d="M8 28c1.5-5 6-7 12-7s10.5 2 12 7" />
      </g>
    );
  }
  if (category === "技能実習") {
    return (
      <g {...props}>
        <rect x="8" y="8" width="16" height="20" rx="2" />
        <path d="M12 14h8M12 18h8M12 22h5" />
      </g>
    );
  }
  if (category === "法改正・行政") {
    return (
      <g {...props}>
        <path d="M8 8h16v20H8z" />
        <path d="M12 8V6h12v18" />
      </g>
    );
  }
  return (
    <g {...props}>
      <path d="M6 24l8-8 6 5 10-12" />
      <path d="M22 9h8v8" />
    </g>
  );
}

export function TopicThumb({ category, size }: { category: TopicCategory; size: "hero" | "card" | "row" }) {
  const color = CATEGORY_COLOR[category];
  const frame = size === "hero" ? "min-h-[168px] sm:min-h-[220px]" : size === "card" ? "aspect-[16/9]" : "h-[76px] w-[92px] shrink-0";
  return (
    <div className={`relative overflow-hidden ${frame}`} style={{ background: color }} aria-hidden="true">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice">
        <Pattern category={category} />
      </svg>
      <svg className="absolute right-3 top-3 size-8 opacity-80" viewBox="0 0 40 36">
        <MarkIcon category={category} />
      </svg>
      {size !== "row" ? (
        <p className="absolute bottom-3 left-4 right-12 text-[20px] font-bold leading-tight text-white sm:text-[24px]" style={serif}>
          {category}
        </p>
      ) : null}
    </div>
  );
}

function CategoryPill({ category }: { category: TopicCategory }) {
  return (
    <span
      className="inline-flex min-h-6 items-center rounded-full px-2.5 text-[12px] font-bold text-white"
      style={{ background: CATEGORY_COLOR[category] }}
    >
      {category}
    </span>
  );
}

function NewBadge() {
  return (
    <span className="inline-flex min-h-6 items-center rounded-full bg-ink px-2 text-[11px] font-bold tracking-wide text-white">
      NEW
    </span>
  );
}

function TopicMeta({ article }: { article: TopicArticle }) {
  return (
    <p className="text-[12px] leading-relaxed text-muted">
      掲載日 <time dateTime={article.publishedAt}>{topicDateLabel(article.publishedAt)}</time>
    </p>
  );
}

const cardClass =
  "block overflow-hidden rounded-site bg-white text-inherit no-underline shadow-card motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-[0_10px_28px_rgb(0_0_0/0.1)]";

export function TopicHero({ article }: { article: TopicArticle }) {
  return (
    <article>
      <Link href={`/topics/${article.id}`} className={`${cardClass} md:grid md:grid-cols-[minmax(0,42%)_1fr]`}>
        <TopicThumb category={article.category} size="hero" />
        <div className="p-5 sm:p-7">
          <p className="flex flex-wrap items-center gap-2">
            <CategoryPill category={article.category} />
            {topicIsNew(article) ? <NewBadge /> : null}
          </p>
          <h2 className="mt-3 text-[28px] leading-snug text-ink sm:text-[36px]" style={serif}>
            {article.title}
          </h2>
          <p className="mt-3 line-clamp-3 text-[16px] leading-relaxed text-body">{article.lead}</p>
          <div className="mt-4">
            <TopicMeta article={article} />
          </div>
        </div>
      </Link>
    </article>
  );
}

export function TopicMediumCard({ article }: { article: TopicArticle }) {
  return (
    <article>
      <Link href={`/topics/${article.id}`} className={cardClass}>
        <TopicThumb category={article.category} size="card" />
        <div className="p-4">
          <p className="flex flex-wrap items-center gap-2">
            <CategoryPill category={article.category} />
            {topicIsNew(article) ? <NewBadge /> : null}
          </p>
          <h2 className="mt-2 text-[18px] leading-snug text-ink sm:text-[20px]" style={serif}>
            {article.title}
          </h2>
          <div className="mt-2">
            <TopicMeta article={article} />
          </div>
        </div>
      </Link>
    </article>
  );
}

export function TopicList({ articles }: { articles: TopicArticle[] }) {
  return (
    <ul className="divide-y divide-black/10 overflow-hidden rounded-site bg-white shadow-card">
      {articles.map((article) => (
        <li key={article.id}>
          <Link href={`/topics/${article.id}`} className="flex items-center gap-3 p-3 no-underline hover:bg-strip sm:gap-4 sm:p-4">
            <TopicThumb category={article.category} size="row" />
            <span className="min-w-0">
              <span className="flex flex-wrap items-center gap-2">
                <CategoryPill category={article.category} />
                {topicIsNew(article) ? <NewBadge /> : null}
              </span>
              <span className="mt-1 block text-[16px] leading-snug text-ink sm:text-[18px]" style={serif}>
                {article.title}
              </span>
              <TopicMeta article={article} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function TopicsRankList({ articles }: { articles: TopicArticle[] }) {
  return (
    <section className="rounded-site bg-white p-4 shadow-card" aria-labelledby="topic-latest">
      <h2 id="topic-latest" className="border-b-2 border-ink pb-2 text-[18px] text-ink" style={serif}>
        最新ニュース
      </h2>
      <ol className="mt-2">
        {articles.map((article, index) => (
          <li key={article.id} className="border-b border-black/10 last:border-b-0">
            <Link href={`/topics/${article.id}`} className="flex min-h-11 items-start gap-3 py-3 no-underline">
              <span className="w-8 shrink-0 text-[22px] leading-none text-primary-dark" style={serif}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0">
                <span className="text-[12px] font-bold" style={{ color: CATEGORY_COLOR[article.category] }}>
                  {article.category}
                </span>
                <span className="mt-0.5 block text-[14px] leading-snug text-ink hover:text-primary-dark" style={serif}>
                  {article.title}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function TopicsSourceBox() {
  return (
    <section className="rounded-site bg-white p-4 shadow-card" aria-labelledby="topic-sources">
      <h2 id="topic-sources" className="border-b-2 border-ink pb-2 text-[18px] text-ink" style={serif}>
        主な出典
      </h2>
      <ul className="mt-1">
        {TOPIC_OFFICIAL_SOURCES.map((source) => (
          <li key={source.url} className="border-b border-black/10 last:border-b-0">
            <a
              href={source.url}
              className="flex min-h-11 items-center text-[14px] font-bold text-primary-dark underline-offset-2 hover:underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              {source.name}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function TopicCategorySections() {
  return (
    <div className="mt-10 space-y-8">
      {TOPIC_CATEGORIES.map((category) => {
        const articles = topicsByCategory(category);
        return (
          <section key={category} id={`topic-${category}`} className="scroll-mt-24" aria-labelledby={`topic-h-${category}`}>
            <h2 id={`topic-h-${category}`} className="flex items-center gap-2 text-[22px] text-ink" style={serif}>
              <span aria-hidden="true" className="h-6 w-1.5" style={{ background: CATEGORY_COLOR[category] }} />
              {category}
            </h2>
            {articles.length === 0 ? (
              <p className="mt-3 text-[13px] text-muted">この欄の記事はまだありません。</p>
            ) : (
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {articles.map((article) => (
                  <li key={article.id}>
                    <Link href={`/topics/${article.id}`} className={`${cardClass} p-4`}>
                      <CategoryPill category={article.category} />
                      <span className="mt-2 block text-[16px] leading-snug text-ink" style={serif}>
                        {article.title}
                      </span>
                      <span className="mt-2 block">
                        <TopicMeta article={article} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}

export function TopicCategoryPill({ category }: { category: TopicCategory }) {
  return <CategoryPill category={category} />;
}

export function topicCategoryColor(category: TopicCategory): string {
  return CATEGORY_COLOR[category];
}

export const topicSerif = serif;
