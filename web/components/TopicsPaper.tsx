import Link from "next/link";
import {
  TOPIC_CATEGORIES,
  TOPIC_SECTION,
  topicCeo,
  topicDateLabel,
  topicHeadline,
  topicsByCategory,
  type TopicArticle,
  type TopicCategory,
  type TopicCeo,
} from "@/lib/topics";

const CATEGORY_COLOR: Record<TopicCategory, string> = {
  育成就労: "#036C2E",
  特定技能: "#1257B0",
  技能実習: "#6B5A00",
  "法改正・行政": "#3D4A6B",
  業界動向: "#0F5C5A",
};

export const TOPIC_OFFICIAL_SOURCES = [
  { name: "出入国在留管理庁", url: "https://www.moj.go.jp/isa/" },
  { name: "厚生労働省", url: "https://www.mhlw.go.jp/" },
  { name: "外国人技能実習機構", url: "https://www.otit.go.jp/" },
] as const;

export function TopicsMasthead({ date }: { date: string }) {
  return (
    <header className="border-b border-black/15 bg-white px-4 py-5 text-left sm:px-6">
      <h1 className="text-[26px] font-bold leading-tight text-ink sm:text-[32px]">{TOPIC_SECTION}</h1>
      <p className="mt-2 max-w-[40em] text-[14px] leading-[1.8] text-body">官公庁が公表した内容の要約です。</p>
      <p className="mt-2 text-[13px] text-muted">
        掲載日{" "}
        <time dateTime={date} className="font-bold text-ink">
          {topicDateLabel(date)}
        </time>
      </p>
    </header>
  );
}

export function TopicIndexList({ articles }: { articles: TopicArticle[] }) {
  return (
    <ol>
      {articles.map((article) => {
        const ceo = topicCeo(article.id);
        const anchor = topicsByCategory(article.category)[0]?.id === article.id ? `topic-${article.category}` : undefined;
        return (
          <li key={article.id} id={anchor} className="scroll-mt-24 border-b border-black/15 py-4 text-left">
            <p className="text-[12px] leading-relaxed text-muted">
              <time dateTime={article.publishedAt}>{topicDateLabel(article.publishedAt)}</time>
              <span aria-hidden="true"> · </span>
              <span className="font-bold" style={{ color: CATEGORY_COLOR[article.category] }}>
                {article.category}
              </span>
            </p>
            <h2 className="mt-1 text-[18px] font-bold leading-snug text-ink">
              <Link href={`/topics/${article.id}`} className="text-ink no-underline hover:text-primary-dark">
                {topicHeadline(article)}
              </Link>
            </h2>
            {ceo?.summary ? <p className="topic-line mt-1 max-w-[40em] text-[14px] leading-[1.8] text-body">{ceo.summary}</p> : null}
          </li>
        );
      })}
    </ol>
  );
}

export function TopicCategoryNav() {
  return (
    <nav aria-label="カテゴリ" className="border-b border-black/15 bg-white">
      <ul className="flex gap-x-4 gap-y-2 overflow-x-auto px-4 py-3 text-left sm:px-6">
        {TOPIC_CATEGORIES.map((category) => (
          <li key={category} className="shrink-0">
            <a href={`#topic-${category}`} className="inline-flex min-h-11 items-center text-[13px] font-bold no-underline hover:underline" style={{ color: CATEGORY_COLOR[category] }}>
              {category}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const DATE_PATTERN = /(\d{4}年\d{1,2}月\d{1,2}日|令和\d{1,2}年\d{1,2}月\d{1,2}日|令和\d{1,2}年\d{1,2}月|\d{1,2}月\d{1,2}日)/g;

export function TopicMarkedText({ text }: { text: string }) {
  const parts = text.split(DATE_PATTERN);
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <mark key={`${part}-${index}`} className="rounded bg-cta-tint px-0.5 font-bold text-ink">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function topicCategoryColor(category: TopicCategory): string {
  return CATEGORY_COLOR[category];
}

export function TopicCeoBox({ ceo }: { ceo: TopicCeo }) {
  return (
    <section className="border border-black/15 bg-white p-4 text-left" aria-label="社長向けの要点">
      <h2 className="text-[16px] font-bold text-ink">要点</h2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[16px] leading-[1.8] text-body">
        {ceo.points.map((point) => (
          <li key={point}>
            <TopicMarkedText text={point} />
          </li>
        ))}
      </ul>
      <h2 className="mt-5 text-[16px] font-bold text-ink">企業への影響</h2>
      <p className="mt-2 text-[16px] leading-[1.8] text-body">{ceo.impact}</p>
      <h2 className="mt-5 text-[16px] font-bold text-ink">対応が必要なこと・期限</h2>
      <p className="mt-2 text-[16px] leading-[1.8] text-body">
        <TopicMarkedText text={ceo.action} />
      </p>
    </section>
  );
}

export function TopicCeoSources({ ceo }: { ceo: TopicCeo }) {
  return (
    <div className="border border-black/15 bg-white p-4 text-left">
      <h2 className="text-[16px] font-bold text-ink">出典</h2>
      <ul className="mt-3 space-y-4 text-[15px] leading-[1.8]">
        {ceo.sources.map((source) => (
          <li key={source.url}>
            <a href={source.url} className="font-bold text-primary-dark underline underline-offset-2" rel="noopener noreferrer" target="_blank">
              {source.name}
            </a>
            {source.date ? (
              <span className="mt-1 block">
                <mark className="rounded bg-cta-tint px-0.5 font-bold text-ink">{source.date}</mark>
              </span>
            ) : null}
            <span className="topic-url mt-1 block text-[12px] text-muted">{source.url}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
