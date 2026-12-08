import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { TopicCategoryPill, TopicThumb, topicCategoryColor, topicSerif } from "@/components/TopicsPaper";
import { pageMeta } from "@/lib/meta";
import { SITE_URL, org } from "@/lib/site";
import { TOPIC_SECTION, relatedTopics, topicById, topicArticles, topicDateLabel, topicIsNew } from "@/lib/topics";

type Params = { id: string };

export function generateStaticParams(): Params[] {
  return topicArticles.map((item) => ({ id: item.id }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { id } = await params;
  const article = topicById(id);
  if (!article) return {};
  return pageMeta(`/topics/${article.id}`, article.title, article.lead);
}

export default async function TopicArticlePage({ params }: { params: Promise<Params> }) {
  const { id } = await params;
  const article = topicById(id);
  if (!article) notFound();
  const related = relatedTopics(article);
  const url = `${SITE_URL}/topics/${article.id}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    description: article.lead,
    inLanguage: "ja",
    mainEntityOfPage: url,
    url,
    author: { "@type": "Organization", name: org.name, url: SITE_URL },
    publisher: { "@type": "Organization", name: org.name, url: SITE_URL },
    isBasedOn: article.sources.map((source) => source.url),
    citation: article.sources.map((source) => source.url),
  };

  return (
    <main className="bg-strip">
      <JsonLd data={jsonLd} />
      <article className="mx-auto max-w-[680px] px-4 py-6 sm:px-6 sm:py-10">
        <nav aria-label="パンくず">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-muted">
            <li>
              <Link href="/topics" className="font-bold text-primary-dark no-underline hover:underline">
                {TOPIC_SECTION}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <a href={`/topics#topic-${article.category}`} className="font-bold no-underline hover:underline" style={{ color: topicCategoryColor(article.category) }}>
                {article.category}
              </a>
            </li>
          </ol>
        </nav>
        <p className="mt-4 flex flex-wrap items-center gap-2">
          <TopicCategoryPill category={article.category} />
          {topicIsNew(article) ? (
            <span className="inline-flex min-h-6 items-center rounded-full bg-ink px-2 text-[11px] font-bold tracking-wide text-white">
              NEW
            </span>
          ) : null}
        </p>
        <h1 className="mt-3 text-[30px] leading-snug text-ink sm:text-[40px]" style={topicSerif}>
          {article.title}
        </h1>
        <div className="mt-4 space-y-1 border-b border-black/10 pb-4 text-[13px] leading-relaxed text-muted">
          <p>
            掲載日 <time dateTime={article.publishedAt}>{topicDateLabel(article.publishedAt)}</time>
          </p>
          <p>出典の公表日 {article.sourcePublished}</p>
        </div>
        <div className="mt-6 overflow-hidden rounded-site">
          <TopicThumb category={article.category} size="hero" />
        </div>
        <div className="mt-8 space-y-5">
          <p className="text-[17px] leading-[1.95] text-body">{article.lead}</p>
          {article.blocks.map((block) => {
            if (block.kind === "h") {
              return (
                <h2 key={block.text} className="pt-3 text-[22px] text-ink" style={topicSerif}>
                  {block.text}
                </h2>
              );
            }
            if (block.kind === "ul") {
              return (
                <ul key={block.items[0]} className="list-disc space-y-3 pl-5 text-[17px] leading-[1.95] text-body">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={block.text} className="text-[17px] leading-[1.95] text-body">
                {block.text}
              </p>
            );
          })}
        </div>
        <div
          className="mt-10 rounded-site border-l-8 bg-white p-5 shadow-card"
          style={{ borderLeftColor: topicCategoryColor(article.category) }}
        >
          <h2 className="text-[20px] text-ink" style={topicSerif}>
            出典
          </h2>
          <ul className="mt-4 space-y-4">
            {article.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} className="font-bold text-primary-dark underline underline-offset-2" rel="noopener noreferrer" target="_blank">
                  {source.name}
                </a>
                <span className="mt-1 block break-all text-[12px] text-muted">{source.url}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-4 text-[13px] leading-relaxed text-muted">{article.note}</p>
      </article>
      <section className="mx-auto max-w-[680px] px-4 pb-10 sm:px-6" aria-labelledby="related-topics">
        <h2 id="related-topics" className="border-b-2 border-ink pb-2 text-[22px] text-ink" style={topicSerif}>
          関連記事
        </h2>
        <ul className="mt-4 grid gap-4">
          {related.map((item) => (
            <li key={item.id}>
              <Link href={`/topics/${item.id}`} className="flex overflow-hidden rounded-site bg-white no-underline shadow-card motion-safe:transition motion-safe:hover:-translate-y-0.5">
                <TopicThumb category={item.category} size="row" />
                <span className="min-w-0 p-4">
                  <TopicCategoryPill category={item.category} />
                  <span className="mt-2 block text-[17px] leading-snug text-ink" style={topicSerif}>
                    {item.title}
                  </span>
                  <span className="mt-2 block text-[12px] text-muted">
                    掲載日 <time dateTime={item.publishedAt}>{topicDateLabel(item.publishedAt)}</time>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
