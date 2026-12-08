import Link from "next/link";
import { TOPIC_CATEGORIES, TOPIC_SECTION, topicDateLabel, type TopicArticle } from "@/lib/topics";

const serif = {
  fontFamily: '"Yu Mincho", YuMincho, "Hiragino Mincho ProN", "Noto Serif JP", "MS PMincho", serif',
} as const;

export function TopicsMasthead({ date }: { date: string }) {
  return (
    <header className="border-y-4 border-primary-dark bg-white px-4 py-5 sm:px-6">
      <h1 className="text-center text-[32px] leading-tight text-ink sm:text-[40px]" style={serif}>
        {TOPIC_SECTION}
      </h1>
      <p className="mt-2 text-center text-[13px] text-muted">掲載日 {topicDateLabel(date)}</p>
      <p className="mt-3 border-t border-line pt-3 text-center text-[13px] leading-relaxed text-body">
        公的機関が公表した内容の要約です。組合の活動報告は
        <Link href="/news" className="font-bold text-primary-dark underline underline-offset-2">
          活動情報
        </Link>
        に掲載しています。
      </p>
    </header>
  );
}

export function TopicKicker({ article }: { article: TopicArticle }) {
  return (
    <div className="space-y-1 text-[12px] leading-relaxed">
      <p className="font-bold text-primary-dark">{article.category}</p>
      <p className="text-muted">
        掲載日 <time dateTime={article.publishedAt}>{topicDateLabel(article.publishedAt)}</time>
      </p>
      <p className="text-muted">出典の公表日 {article.sourcePublished}</p>
    </div>
  );
}

export function TopicHeadline({ article, size }: { article: TopicArticle; size: "lead" | "card" }) {
  const className = size === "lead"
    ? "mt-2 text-[28px] leading-snug text-ink sm:text-[36px]"
    : "mt-2 text-[18px] leading-snug text-ink";
  return (
    <h2 className={className} style={serif}>
      <Link href={`/topics/${article.id}`} className="text-inherit no-underline hover:text-primary-dark">
        {article.title}
      </Link>
    </h2>
  );
}

export function TopicsSidebar({ articles }: { articles: TopicArticle[] }) {
  return (
    <aside className="border border-line bg-strip p-4" aria-label="最新">
      <h2 className="border-b-2 border-ink pb-2 text-[18px] text-ink" style={serif}>
        最新
      </h2>
      <ol className="mt-3 space-y-3">
        {articles.map((article, index) => (
          <li key={article.id} className="border-b border-line pb-3 last:border-b-0 last:pb-0">
            <Link href={`/topics/${article.id}`} className="group block min-h-11 no-underline">
              <span className="text-[12px] font-bold text-primary-dark">
                {String(index + 1).padStart(2, "0")}　{article.category}
              </span>
              <span className="mt-1 block text-[15px] leading-snug text-ink group-hover:text-primary-dark" style={serif}>
                {article.title}
              </span>
              <span className="mt-1 block text-[12px] leading-relaxed text-muted">
                掲載日 <time dateTime={article.publishedAt}>{topicDateLabel(article.publishedAt)}</time>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </aside>
  );
}

export function TopicCategoryGrid({ groups }: { groups: { category: (typeof TOPIC_CATEGORIES)[number]; articles: TopicArticle[] }[] }) {
  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {groups.map((group) => (
        <section key={group.category} id={`topic-${group.category}`} className="border border-line bg-white p-4" aria-labelledby={`topic-h-${group.category}`}>
          <h2 id={`topic-h-${group.category}`} className="border-b-2 border-primary-dark pb-2 text-[20px] text-ink" style={serif}>
            {group.category}
          </h2>
          {group.articles.length === 0 ? (
            <p className="mt-3 text-[13px] leading-relaxed text-muted">この欄の記事はまだありません。</p>
          ) : (
            <ul className="mt-3 space-y-4">
              {group.articles.map((article) => (
                <li key={article.id}>
                  <p className="text-[12px] leading-relaxed text-muted">
                    掲載日 <time dateTime={article.publishedAt}>{topicDateLabel(article.publishedAt)}</time>
                  </p>
                  <p className="text-[12px] leading-relaxed text-muted">出典の公表日 {article.sourcePublished}</p>
                  <h3 className="mt-1 text-[17px] leading-snug" style={serif}>
                    <Link href={`/topics/${article.id}`} className="text-ink no-underline hover:text-primary-dark">
                      {article.title}
                    </Link>
                  </h3>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}

export const topicSerif = serif;
