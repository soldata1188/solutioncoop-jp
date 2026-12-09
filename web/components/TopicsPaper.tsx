import Link from "next/link";
import {
  TOPIC_CATEGORIES,
  TOPIC_SECTION,
  topicCeo,
  topicDateLabel,
  topicHeadline,
  topicsByCategory,
  type TopicArticle,
  type TopicCeo,
} from "@/lib/topics";

export const TOPIC_OFFICIAL_SOURCES = [
  { name: "出入国在留管理庁", url: "https://www.moj.go.jp/isa/" },
  { name: "厚生労働省", url: "https://www.mhlw.go.jp/" },
  { name: "外国人技能実習機構", url: "https://www.otit.go.jp/" },
] as const;

export function TopicsMasthead({ date }: { date: string }) {
  return (
    <header className="border-b border-[#e8e8e8] bg-white py-8 text-left">
      <h1 className="text-[24px] font-bold leading-snug text-[#222] sm:text-[28px]">{TOPIC_SECTION}</h1>
      <p className="mt-4 max-w-[40em] text-[16px] leading-[1.9] text-[#222]">官公庁が公表した内容の要約です。</p>
      <p className="topic-meta mt-4">
        掲載日{" "}
        <time dateTime={date}>{topicDateLabel(date)}</time>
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
          <li key={article.id} id={anchor} className="scroll-mt-24 border-b border-[#e8e8e8] bg-white py-8 text-left">
            <p className="topic-meta">
              <time dateTime={article.publishedAt}>{topicDateLabel(article.publishedAt)}</time>
              <span aria-hidden="true"> · </span>
              <span>{article.category}</span>
            </p>
            <h2 className="mt-2 text-[18px] font-bold leading-snug sm:text-[20px]">
              <Link href={`/topics/${article.id}`} className="topic-link">
                {topicHeadline(article)}
              </Link>
            </h2>
            {ceo?.summary ? (
              <p className="mt-4 max-w-[40em] text-[16px] leading-[1.9] text-[#222]">
                <TopicMarkedText text={ceo.summary} />
              </p>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}

export function TopicCategoryNav() {
  return (
    <nav aria-label="カテゴリ" className="border-b border-[#e8e8e8] bg-white">
      <ul className="flex flex-wrap gap-x-6 gap-y-2 py-4 text-left">
        {TOPIC_CATEGORIES.map((category) => (
          <li key={category}>
            <a href={`#topic-${category}`} className="topic-link inline-flex min-h-11 items-center text-[14px]">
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
          <strong key={`${part}-${index}`} className="topic-date">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function TopicCeoBox({ ceo }: { ceo: TopicCeo }) {
  return (
    <section className="bg-white text-left" aria-label="社長向けの要点">
      <h2 className="topic-h2">要点</h2>
      <ul className="mt-4 list-disc space-y-4 pl-5 text-[17px] leading-[1.9] text-[#222]">
        {ceo.points.map((point) => (
          <li key={point}>
            <TopicMarkedText text={point} />
          </li>
        ))}
      </ul>
      <h2 className="topic-h2 mt-12">企業への影響</h2>
      <p className="mt-4 text-[17px] leading-[1.9] text-[#222]">{ceo.impact}</p>
      <h2 className="topic-h2 mt-12">対応が必要なこと・期限</h2>
      <p className="mt-4 text-[17px] leading-[1.9] text-[#222]">
        <TopicMarkedText text={ceo.action} />
      </p>
    </section>
  );
}

export function TopicCeoSources({ ceo }: { ceo: TopicCeo }) {
  return (
    <div className="bg-white text-left">
      <h2 className="topic-h2">出典</h2>
      <ul className="mt-4 space-y-8 text-[16px] leading-[1.9]">
        {ceo.sources.map((source) => (
          <li key={source.url}>
            <a href={source.url} className="topic-link" rel="noopener noreferrer" target="_blank">
              {source.name}
            </a>
            {source.date ? (
              <span className="mt-2 block text-[#222]">
                <strong className="topic-date">{source.date}</strong>
              </span>
            ) : null}
            <span className="topic-url topic-meta mt-2 block">{source.url}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
