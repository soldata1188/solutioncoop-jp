import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/lib/meta";
import { newsCardTitle, newsItems, newsSrcSet, type NewsItem } from "@/lib/news";

export function generateStaticParams() {
  return newsItems.map((item) => ({ id: item.id }));
}

function findItem(id: string): NewsItem | undefined {
  return newsItems.find((item) => item.id === id);
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const item = findItem(id);
  if (!item) return {};
  const title = newsCardTitle(item);
  const description = item.text.split("\n")[0] ?? title;
  return pageMeta(`/news/${item.id}`, title, description);
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = findItem(id);
  if (!item) notFound();
  const title = newsCardTitle(item);
  const widths = item.imageWidths ?? [960];
  const fallbackWidth = Math.max(...widths);
  return (
    <>
      <PageHeader
        path={`/news/${item.id}`}
        title={title}
        crumb={title}
        ancestors={[{ name: "活動情報", path: "/news" }]}
      />
      <article className="mx-auto max-w-[812px] px-4 py-10">
        {item.createdAt ? <time dateTime={item.createdAt} className="text-sm text-muted">{item.createdAt.slice(0, 10)}</time> : null}
        {item.imageAlt ? (
          <picture className="mt-4 block">
            <source type="image/avif" sizes="(min-width: 812px) 780px, calc(100vw - 32px)" srcSet={newsSrcSet(item, "avif")} />
            <source type="image/webp" sizes="(min-width: 812px) 780px, calc(100vw - 32px)" srcSet={newsSrcSet(item, "webp")} />
            <img
              src={`/news/${item.id}-640.webp`}
              alt={item.imageAlt}
              width={fallbackWidth}
              height={Math.round((fallbackWidth * 3) / 4)}
              fetchPriority="high"
              decoding="async"
              sizes="(min-width: 812px) 780px, calc(100vw - 32px)"
              className="h-auto w-full rounded-site object-cover"
            />
          </picture>
        ) : null}
        <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-body md:text-base">
          {item.text.split("\n").filter(Boolean).map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </article>
    </>
  );
}
