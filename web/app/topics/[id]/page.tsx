import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { TopicSources, TopicText } from "@/components/TopicsPaper";
import { pageMeta } from "@/lib/meta";
import { CONTACT_HREF, SITE_URL, breadcrumbJsonLd, org } from "@/lib/site";
import {
  TOPIC_SECTION,
  relatedTopics,
  topicById,
  topicArticles,
  topicCeo,
  topicDateLabel,
  topicHeadline,
  topicServiceHref,
  topicSourceCatalog,
} from "@/lib/topics";
import { isTopicListBlock, topicBodyBlocks } from "@/lib/topics-view";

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
  const ceo = topicCeo(article.id);
  const headline = topicHeadline(article);
  const body = topicBodyBlocks(ceo?.body);
  const sources = ceo?.sources ?? article.sources;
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

  const crumbLd = breadcrumbJsonLd([
    { name: TOPIC_SECTION, path: "/topics" },
    { name: topicHeadline(article), path: `/topics/${article.id}` },
  ]);

  return (
    <div className="topics-page bg-white" lang="ja">
      <JsonLd data={jsonLd} />
      <JsonLd data={crumbLd} />
      <div className="topic-article mx-auto max-w-[1120px] bg-white px-4 pb-12 pt-6 text-left sm:px-8 sm:pb-16 sm:pt-8">
        <article className="topic-column">
          <header>
            <p className="topic-kicker">
              <span className="topic-chip">{article.category}</span>
              <time className="topic-published" dateTime={article.publishedAt}>
                {topicDateLabel(article.publishedAt)}
              </time>
            </p>
            <h1 className="topic-h1">{headline}</h1>
          </header>
          <div className="topic-prose">
            {body.map((block, index) =>
              isTopicListBlock(block) ? (
                <ul key={index} className="topic-body">
                  {block.list.map((item, itemIndex) => (
                    <li key={itemIndex}>
                      <TopicText text={item} />
                    </li>
                  ))}
                </ul>
              ) : (
                <p key={index} className="topic-body">
                  <TopicText text={block} />
                </p>
              ),
            )}
          </div>
          <TopicSources sources={sources} fallbackTitle={headline} known={topicSourceCatalog()} />
        </article>
        <div className="topic-column">
          <div className="topic-cta">
            <a className="topic-cta-service" href={topicServiceHref[article.category]}>
              関連サービスを見る
            </a>
            <a className="topic-cta-consult" href={CONTACT_HREF}>
              この件を相談する
            </a>
          </div>
          <p className="topic-back">
            <Link href="/topics" className="topic-link">
              一覧へ戻る
            </Link>
          </p>
          {related.length > 0 ? (
            <section className="topic-related" aria-labelledby="related-news">
              <h2 id="related-news" className="topic-h2 topic-h2-follow">
                関連する制度情報
              </h2>
              <ul className="topic-related-list">
                {related.map((item) => (
                  <li key={item.id}>
                    <Link href={`/topics/${item.id}`} className="topic-link topic-related-title">
                      {topicHeadline(item)}
                    </Link>
                    <p className="topic-meta">
                      <time dateTime={item.publishedAt}>{topicDateLabel(item.publishedAt)}</time>
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </div>
    </div>
  );
}
