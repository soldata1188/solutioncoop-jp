import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { TopicCeoSources, TopicComment, TopicPhrase, TopicText } from "@/components/TopicsPaper";
import { pageMeta } from "@/lib/meta";
import { CONTACT_HREF, SITE_URL, breadcrumbJsonLd, org } from "@/lib/site";
import { SHOW_TOPIC_COMMENT, TOPIC_SECTION, relatedTopics, topicById, topicArticles, topicCeo, topicDateLabel, topicHeadline, topicServiceHref } from "@/lib/topics";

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

  const crumbLd = breadcrumbJsonLd([
    { name: TOPIC_SECTION, path: "/topics" },
    { name: topicHeadline(article), path: `/topics/${article.id}` },
  ]);

  return (
    <main className="topics-page bg-white" lang="ja">
      <JsonLd data={jsonLd} />
      <JsonLd data={crumbLd} />
      <div className="topic-article mx-auto max-w-[1120px] bg-white px-6 pb-12 pt-6 text-left sm:px-8 sm:pb-16 sm:pt-8">
        <article className="max-w-[680px] bg-white">
          <nav aria-label="パンくずリスト" className="mb-6 text-[13px] leading-[1.7] text-primary-dark">
            <Link href="/" className="topic-link">
              ホーム
            </Link>
            <span aria-hidden="true"> ＞ </span>
            <Link href="/topics" className="topic-link">
              {TOPIC_SECTION}
            </Link>
          </nav>
          <h1 className="text-[24px] font-bold leading-snug text-[#222] sm:text-[32px]">
            <TopicPhrase text={topicHeadline(article)} />
          </h1>
          <p className="topic-meta mt-4">
            <time dateTime={article.publishedAt}>{topicDateLabel(article.publishedAt)}</time>
            <span aria-hidden="true"> · </span>
            <span>{article.category}</span>
          </p>
          {ceo ? (
            <p className="topic-body mt-8 text-[#222]">
              <TopicText text={ceo.summary} />
            </p>
          ) : null}
          {ceo ? (
            <>
              <h2 className="topic-h2">企業への影響</h2>
              <p className="topic-body text-[#222]">
                <TopicText text={ceo.impact} />
              </p>
              <h2 className="topic-h2">対応が必要なこと・期限</h2>
              <ul className="topic-body list-disc space-y-2 pl-5 text-[#222]">
                {ceo.action.map((item) => (
                  <li key={item}>
                    <TopicText text={item} emphasizeDates />
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          {SHOW_TOPIC_COMMENT && ceo ? <TopicComment ceo={ceo} /> : null}
          {ceo ? (
            <TopicCeoSources ceo={ceo} />
          ) : (
            <div className="text-left">
              <h2 className="topic-h2">出典</h2>
              <ul className="topic-body space-y-8">
                {article.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} className="topic-link" rel="noopener noreferrer" target="_blank">
                      <TopicText text={source.name} />
                    </a>
                    <span className="topic-url topic-meta mt-2 block">{source.url}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </article>
        <div className="topic-cta max-w-[680px]">
          <a className="topic-cta-service" href={topicServiceHref[article.category]}>
            関連サービスを見る
          </a>
          <a className="topic-cta-consult" href={CONTACT_HREF}>
            この件を相談する
          </a>
        </div>
        <section className="mt-16 max-w-[680px] border-t border-[#e8e8e8] bg-white pt-8" aria-labelledby="related-news">
          <h2 id="related-news" className="topic-h2 topic-h2-follow">
            関連する制度情報
          </h2>
          <ul className="divide-y divide-[#e8e8e8]">
            {related.map((item) => (
              <li key={item.id} className="bg-white py-6">
                <Link href={`/topics/${item.id}`} className="topic-link font-bold">
                  <TopicPhrase text={topicHeadline(item)} />
                </Link>
                <p className="topic-meta mt-2">
                  <time dateTime={item.publishedAt}>{topicDateLabel(item.publishedAt)}</time>
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-8">
            <Link href="/topics" className="topic-link">
              制度情報更新の一覧へ戻る
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
