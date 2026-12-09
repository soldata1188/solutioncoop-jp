import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { TopicCeoSources, TopicMarkedText } from "@/components/TopicsPaper";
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
    <main className="topics-page bg-white">
      <JsonLd data={jsonLd} />
      <div className="mx-auto max-w-[1120px] bg-white px-6 py-12 text-left sm:px-8 sm:py-16">
        <article className="max-w-[680px] bg-white">
          <h1 className="text-[26px] font-bold leading-snug text-[#222] sm:text-[32px]">{topicHeadline(article)}</h1>
          <p className="topic-meta mt-4">
            <time dateTime={article.publishedAt}>{topicDateLabel(article.publishedAt)}</time>
            <span aria-hidden="true"> · </span>
            <span>{article.category}</span>
          </p>
          {ceo ? (
            <p className="mt-8 text-[17px] leading-[1.9] text-[#222]">
              <TopicMarkedText text={topicPointsLead(ceo.points)} />
            </p>
          ) : null}
          {ceo ? (
            <>
              <h2 className="topic-h2 mt-12">企業への影響</h2>
              <p className="mt-4 text-[17px] leading-[1.9] text-[#222]">{ceo.impact}</p>
              <h2 className="topic-h2 mt-12">対応が必要なこと・期限</h2>
              <p className="mt-4 text-[17px] leading-[1.9] text-[#222]">
                <TopicMarkedText text={ceo.action} />
              </p>
            </>
          ) : null}
          <h2 className="topic-h2 mt-12">詳細</h2>
          <div className="mt-4 space-y-4">
            <p className="text-[17px] leading-[1.9] text-[#222]">{article.lead}</p>
            {article.blocks.map((block) => {
              if (block.kind === "h") {
                return (
                  <h3 key={block.text} className="pt-4 text-[17px] font-bold leading-snug text-[#222]">
                    {block.text}
                  </h3>
                );
              }
              if (block.kind === "ul") {
                return (
                  <ul key={block.items[0]} className="list-disc space-y-2 pl-5 text-[17px] leading-[1.9] text-[#222]">
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={block.text} className="text-[17px] leading-[1.9] text-[#222]">
                  {block.text}
                </p>
              );
            })}
            <p className="text-[16px] leading-[1.9] text-[#6b6b6b]">{article.note}</p>
          </div>
          <div className="mt-12">
            {ceo ? (
              <TopicCeoSources ceo={ceo} />
            ) : (
              <div className="text-left">
                <h2 className="topic-h2">出典</h2>
                <ul className="mt-4 space-y-8 text-[16px] leading-[1.9]">
                  {article.sources.map((source) => (
                    <li key={source.url}>
                      <a href={source.url} className="topic-link" rel="noopener noreferrer" target="_blank">
                        {source.name}
                      </a>
                      <span className="topic-url topic-meta mt-2 block">{source.url}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </article>
        <section className="mt-16 max-w-[680px] border-t border-[#e8e8e8] bg-white pt-8" aria-labelledby="related-news">
          <h2 id="related-news" className="topic-h2">
            関連ニュース
          </h2>
          <ul className="mt-4 divide-y divide-[#e8e8e8]">
            {related.map((item) => (
              <li key={item.id} className="bg-white py-6">
                <Link href={`/topics/${item.id}`} className="topic-link text-[16px] font-bold leading-[1.9]">
                  {topicHeadline(item)}
                </Link>
                <p className="topic-meta mt-2">
                  <time dateTime={item.publishedAt}>{topicDateLabel(item.publishedAt)}</time>
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-8">
            <Link href="/topics" className="topic-link text-[16px] leading-[1.9]">
              ニュース一覧へ戻る
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
