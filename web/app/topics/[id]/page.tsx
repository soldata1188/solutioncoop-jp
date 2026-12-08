import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { topicSerif } from "@/components/TopicsPaper";
import { pageMeta } from "@/lib/meta";
import { SITE_URL, org } from "@/lib/site";
import { TOPIC_SECTION, relatedTopics, topicById, topicArticles, topicDateLabel } from "@/lib/topics";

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
      <article className="mx-auto max-w-[760px] px-4 py-6 sm:px-6 sm:py-8">
        <p className="text-[12px] font-bold tracking-[0.16em] text-primary-dark">
          <Link href="/topics" className="text-primary-dark no-underline hover:underline">
            {TOPIC_SECTION}
          </Link>
        </p>
        <h1 className="mt-2 text-[28px] leading-snug text-ink sm:text-[36px]" style={topicSerif}>
          {article.title}
        </h1>
        <div className="mt-3 space-y-1 text-[13px] leading-relaxed text-muted">
          <p>
            掲載日 <time dateTime={article.publishedAt}>{topicDateLabel(article.publishedAt)}</time>
            <span className="ml-3">{article.category}</span>
          </p>
          <p>出典の公表日 {article.sourcePublished}</p>
        </div>
        <div className="mt-6 space-y-4 border-t-4 border-primary-dark pt-6">
          <p className="text-[16px] leading-[1.9] text-body">{article.lead}</p>
          {article.blocks.map((block) => {
            if (block.kind === "h") {
              return (
                <h2 key={block.text} className="pt-2 text-[20px] text-ink" style={topicSerif}>
                  {block.text}
                </h2>
              );
            }
            if (block.kind === "ul") {
              return (
                <ul key={block.items[0]} className="list-disc space-y-3 pl-5 text-[16px] leading-[1.9] text-body">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={block.text} className="text-[16px] leading-[1.9] text-body">
                {block.text}
              </p>
            );
          })}
        </div>
        <div className="mt-8 border border-line bg-white p-4 text-[14px] leading-relaxed text-body">
          <p className="font-bold text-ink">出典</p>
          <ul className="mt-3 space-y-4">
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
        <section className="mt-8" aria-labelledby="related-topics">
          <h2 id="related-topics" className="border-b-2 border-ink pb-2 text-[20px] text-ink" style={topicSerif}>
            関連記事
          </h2>
          <ul className="mt-3 space-y-3">
            {related.map((item) => (
              <li key={item.id}>
                <Link href={`/topics/${item.id}`} className="block min-h-11 no-underline">
                  <span className="text-[12px] font-bold text-primary-dark">{item.category}</span>
                  <span className="mt-1 block text-[17px] leading-snug text-ink hover:text-primary-dark" style={topicSerif}>
                    {item.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}
