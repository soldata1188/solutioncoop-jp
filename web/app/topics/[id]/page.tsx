import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { TopicCeoSources, TopicMarkedText, topicCategoryColor } from "@/components/TopicsPaper";
import { pageMeta } from "@/lib/meta";
import { SITE_URL, org } from "@/lib/site";
import { relatedTopics, topicById, topicArticles, topicCeo, topicDateLabel, topicHeadline, topicPointsLead } from "@/lib/topics";

type Params = { id: string };

export function generateStaticParams(): Params[] {
  return topicArticles.map((item) => ({ id: item.id }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { id } = await params;
  const article = topicById(id);
  if (!article) return {};
  const meta = pageMeta(`/topics/${article.id}`, article.title, article.lead);
  const { images: _openGraphImages, ...openGraph } = meta.openGraph ?? {};
  const { images: _twitterImages, ...twitter } = meta.twitter ?? {};
  return { ...meta, openGraph, twitter };
}

export default async function TopicArticlePage({ params }: { params: Promise<Params> }) {
  const { id } = await params;
  const article = topicById(id);
  if (!article) notFound();
  const related = relatedTopics(article);
  const ceo = topicCeo(article.id);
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
    <main className="topics-page bg-strip">
      <JsonLd data={jsonLd} />
      <div className="mx-auto max-w-[1120px] px-4 py-8 text-left sm:px-6 sm:py-10">
      <article className="max-w-[680px]">
        <h1 className="text-[32px] font-bold leading-snug text-ink sm:text-[40px]">{topicHeadline(article)}</h1>
        <p className="mt-3 text-[14px] leading-[1.8] text-muted">
          <time dateTime={article.publishedAt}>{topicDateLabel(article.publishedAt)}</time>
          <span aria-hidden="true"> · </span>
          <span className="font-bold" style={{ color: topicCategoryColor(article.category) }}>
            {article.category}
          </span>
        </p>
        {ceo ? (
          <p className="mt-6 text-[17px] leading-[1.9] text-body">
            <TopicMarkedText text={topicPointsLead(ceo.points)} />
          </p>
        ) : null}
        {ceo ? (
          <>
            <h2 className="mt-8 text-[20px] font-bold leading-snug text-ink">企業への影響</h2>
            <p className="mt-3 text-[17px] leading-[1.9] text-body">{ceo.impact}</p>
            <h2 className="mt-8 text-[20px] font-bold leading-snug text-ink">対応が必要なこと・期限</h2>
            <p className="mt-3 text-[17px] leading-[1.9] text-body">
              <TopicMarkedText text={ceo.action} />
            </p>
          </>
        ) : null}
        <h2 className="mt-8 text-[20px] font-bold leading-snug text-ink">詳細</h2>
        <div className="mt-3 space-y-4">
          <p className="text-[17px] leading-[1.9] text-body">{article.lead}</p>
          {article.blocks.map((block) => {
            if (block.kind === "h") {
              return (
                <h3 key={block.text} className="pt-2 text-[17px] font-bold leading-snug text-ink">
                  {block.text}
                </h3>
              );
            }
            if (block.kind === "ul") {
              return (
                <ul key={block.items[0]} className="list-disc space-y-2 pl-5 text-[17px] leading-[1.9] text-body">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={block.text} className="text-[17px] leading-[1.9] text-body">
                {block.text}
              </p>
            );
          })}
          <p className="text-[15px] leading-[1.9] text-muted">{article.note}</p>
        </div>
        <div className="mt-8">
          {ceo ? (
            <TopicCeoSources ceo={ceo} />
          ) : (
            <div className="text-left">
              <h2 className="text-[20px] font-bold leading-snug text-ink">出典</h2>
              <ul className="mt-3 space-y-4 text-[16px] leading-[1.9]">
                {article.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} className="font-bold text-primary-dark underline underline-offset-2" rel="noopener noreferrer" target="_blank">
                      {source.name}
                    </a>
                    <span className="topic-url mt-1 block text-[13px] text-muted">{source.url}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </article>
      <section className="mt-10 max-w-[680px] border-t border-black/15 pt-6" aria-labelledby="related-news">
        <h2 id="related-news" className="text-[20px] font-bold leading-snug text-ink">
          関連ニュース
        </h2>
        <ul className="mt-3 divide-y divide-black/10">
          {related.map((item) => (
            <li key={item.id} className="py-3">
              <Link href={`/topics/${item.id}`} className="text-[16px] font-bold leading-[1.9] text-ink no-underline hover:text-primary-dark">
                {topicHeadline(item)}
              </Link>
              <p className="text-[13px] leading-[1.8] text-muted">
                <time dateTime={item.publishedAt}>{topicDateLabel(item.publishedAt)}</time>
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-4">
          <Link href="/topics" className="text-[16px] font-bold leading-[1.9] text-primary-dark underline underline-offset-2">
            ニュース一覧へ戻る
          </Link>
        </p>
      </section>
      </div>
    </main>
  );
}
