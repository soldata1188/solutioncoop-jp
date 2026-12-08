import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { pageMeta } from "@/lib/meta";
import { newsCardTitle, newsItems } from "@/lib/news";

export const metadata = pageMeta("/news", "活動情報", "組合からのお知らせ");

export default function Page() {
  return (
    <>
      <PageHeader path="/news" title="組合の日々の活動" />
      <div className="mx-auto max-w-[812px] px-4 py-10">
        <ul className="divide-y divide-line border-y border-line">
          {newsItems.map((item) => (
            <li key={item.id}>
              <Link href={`/news/${item.id}`} prefetch={false} className="flex min-h-11 flex-col justify-center gap-1 py-4 text-ink no-underline hover:text-primary-dark">
                {item.createdAt ? <time dateTime={item.createdAt} className="text-xs text-muted">{item.createdAt.slice(0, 10)}</time> : null}
                <span className="text-base font-bold leading-snug">{newsCardTitle(item)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
