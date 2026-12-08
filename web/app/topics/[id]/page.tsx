import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { TopicAgoScript, TopicByline, TopicCeoBox, TopicCeoSources, TopicMedia, topicCategoryColor } from "@/components/TopicsPaper";
import { pageMeta } from "@/lib/meta";
import { SITE_URL, org } from "@/lib/site";
import { TOPIC_SECTION, relatedTopics, topicById, topicArticles, topicCeo, topicDateLabel, topicHeadline, topicImageAlt } from "@/lib/topics";

type Params = { id: string };

export function generateStaticParams(): Params[] {
  return topicArticles.map((item) => ({ id: item.id }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { id } = await params;
  const article = topicById(id);
  if (!article) return {};
  const meta = pageMeta(`/topics/${article.id}`, article.title, article.lead);
  if (!article.image) return meta;
  const image = { url: article.image, width: 1200, height: 675, alt: topicImageAlt(article) };
  return {
    ...meta,
    openGraph: { ...meta.openGraph, images: [image] },
    twitter: { ...meta.twitter, images: [article.image] },
  };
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
    ...(article.image ? { image: [`${SITE_URL}${article.image}`] } : {}),
  };

  return (
    <main className="topics-page bg-strip">
      <JsonLd data={jsonLd} />
      <div className="mx-auto max-w-[1120px] px-4 py-6 text-left sm:px-6 sm:py-8">
      <article className="max-w-[40em]">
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
        <h1 className="mt-4 text-[28px] font-bold leading-snug text-ink [text-wrap:wrap] sm:text-[32px]">{topicHeadline(article)}</h1>
        <div className="mt-3 border-b border-black/10 pb-3">
          <TopicByline article={article} />
          <p className="mt-1 text-[12px] leading-relaxed text-muted">出典の公表日 {article.sourcePublished}</p>
        </div>
        <div className="mt-5">
          <TopicMedia article={article} variant="wide" priority full />
        </div>
        {ceo ? (
          <div className="mt-6">
            <TopicCeoBox ceo={ceo} />
          </div>
        ) : null}
        <div className="mt-6">
          {ceo ? (
            <TopicCeoSources ceo={ceo} />
          ) : (
            <div className="rounded-xl border border-black/10 bg-white p-4">
              <h2 className="text-[16px] font-bold text-ink">出典</h2>
              <ul className="mt-3 space-y-4 text-[15px] leading-[1.8]">
                {article.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} className="font-bold text-primary-dark underline underline-offset-2" rel="noopener noreferrer" target="_blank">
                      {source.name}
                    </a>
                    <span className="topic-url mt-1 block text-[12px] text-muted">{source.url}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <details className="mt-8 max-w-[40em] border-t border-black/10 pt-4">
          <summary className="cursor-pointer text-[18px] font-bold text-ink">詳細</summary>
          <div className="mt-4 space-y-4">
          <p className="text-[16px] leading-[1.8] text-body">{article.lead}</p>
          {article.blocks.map((block) => {
            if (block.kind === "h") {
              return (
                <h3 key={block.text} className="pt-2 text-[16px] font-bold text-ink">
                  {block.text}
                </h3>
              );
            }
            if (block.kind === "ul") {
              return (
                <ul key={block.items[0]} className="list-disc space-y-2 pl-5 text-[16px] leading-[1.8] text-body">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={block.text} className="text-[16px] leading-[1.8] text-body">
                {block.text}
              </p>
            );
          })}
          <div>
            <h3 className="text-[16px] font-bold text-ink">出典</h3>
            <ul className="mt-3 space-y-4 text-[15px] leading-[1.8]">
              {article.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} className="font-bold text-primary-dark underline underline-offset-2" rel="noopener noreferrer" target="_blank">
                    {source.name}
                  </a>
                  <span className="topic-url mt-1 block text-[12px] text-muted">{source.url}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-[13px] leading-[1.8] text-muted">{article.note}</p>
          </div>
        </details>
      </article>
      <section className="max-w-[40em] pb-10" aria-labelledby="related-topics">
        <h2 id="related-topics" className="text-[18px] font-bold text-ink">
          関連記事
        </h2>
        <ul className="mt-3 grid gap-4">
          {related.map((item) => (
            <li key={item.id} className="rounded-xl border border-black/10 bg-white">
              <Link href={`/topics/${item.id}`} className="grid grid-cols-[minmax(0,1fr)_92px] items-start gap-4 p-4 no-underline">
                <span className="min-w-0">
                  <span className="text-[12px] font-bold" style={{ color: topicCategoryColor(item.category) }}>
                    {item.category}
                  </span>
                  <span className="topic-clamp mt-1 block text-[16px] font-bold leading-snug text-ink">{topicHeadline(item)}</span>
                  <span className="mt-1 block text-[12px] text-muted">
                    掲載日 <time dateTime={item.publishedAt}>{topicDateLabel(item.publishedAt)}</time>
                  </span>
                </span>
                <TopicMedia article={item} variant="square" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      </div>
      <TopicAgoScript />
    </main>
  );
}
