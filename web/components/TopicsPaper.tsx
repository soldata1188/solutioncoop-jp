import Link from "next/link";
import {
  TOPIC_CATEGORIES,
  TOPIC_SECTION,
  topicAgoLabel,
  topicCeo,
  topicDateLabel,
  topicHeadline,
  topicImageAlt,
  topicSourceOrg,
  topicsByCategory,
  type TopicArticle,
  type TopicCategory,
  type TopicCeo,
} from "@/lib/topics";

/** 白文字とのコントラストはいずれも 4.5:1 以上 */
const CATEGORY_COLOR: Record<TopicCategory, string> = {
  育成就労: "#036C2E",
  特定技能: "#1257B0",
  技能実習: "#6B5A00",
  "法改正・行政": "#3D4A6B",
  業界動向: "#0F5C5A",
};

export const TOPIC_OFFICIAL_SOURCES = [
  { name: "出入国在留管理庁", url: "https://www.moj.go.jp/isa/" },
  { name: "厚生労働省", url: "https://www.mhlw.go.jp/" },
  { name: "外国人技能実習機構", url: "https://www.otit.go.jp/" },
] as const;

const AI_CAPTION = "イメージ画像（AI生成）";
const cardTitle = "topic-clamp text-[18px] font-bold leading-snug text-ink";
const leadTitle = "topic-clamp text-[20px] font-bold leading-snug text-ink sm:text-[22px]";

export function TopicsMasthead({ date }: { date: string }) {
  return (
    <header className="bg-white px-4 py-4 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-[26px] font-bold leading-tight tracking-tight text-ink sm:text-[32px]">{TOPIC_SECTION}</h1>
          <p className="mt-1 max-w-[40rem] text-[14px] leading-relaxed text-body">
            官公庁が公表した内容の要約です。組合の活動報告は
            <Link href="/news" className="mx-1 font-bold text-primary-dark underline underline-offset-2">
              活動情報
            </Link>
            に掲載しています。
          </p>
        </div>
        <p className="text-[13px] text-muted">
          掲載日{" "}
          <time dateTime={date} className="font-bold text-ink">
            {topicDateLabel(date)}
          </time>
        </p>
      </div>
    </header>
  );
}

export function TopicTabs() {
  return (
    <nav aria-label="カテゴリ" className="sticky top-[57px] z-30 border-y border-black/10 bg-white/95 backdrop-blur-sm">
      <ul className="flex gap-2 overflow-x-auto px-4 py-2 sm:px-6">
        <li className="shrink-0">
          <a href="#top" className="inline-flex min-h-11 items-center rounded-full bg-ink px-3 text-[13px] font-bold text-white no-underline">
            トップ
          </a>
        </li>
        {TOPIC_CATEGORIES.map((category) => (
          <li key={category} className="shrink-0">
            <a
              href={`#topic-${category}`}
              className="inline-flex min-h-11 items-center rounded-full bg-strip px-3 text-[13px] font-bold text-ink no-underline hover:bg-black/5"
            >
              {category}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Pattern({ category }: { category: TopicCategory }) {
  const common = { stroke: "#fff", strokeOpacity: 0.28, fill: "none" } as const;
  if (category === "育成就労") {
    return (
      <g>
        {Array.from({ length: 6 }, (_, i) => (
          <circle key={i} cx={24 + (i % 3) * 64} cy={28 + Math.floor(i / 3) * 52} r="14" {...common} />
        ))}
      </g>
    );
  }
  if (category === "特定技能") {
    return (
      <g>
        {Array.from({ length: 4 }, (_, i) => (
          <path key={i} d={`M0 ${24 + i * 24}H200`} {...common} />
        ))}
      </g>
    );
  }
  if (category === "技能実習") {
    return (
      <g>
        {Array.from({ length: 7 }, (_, i) => (
          <path key={i} d={`M${-10 + i * 30} 0L${30 + i * 30} 120`} {...common} />
        ))}
      </g>
    );
  }
  if (category === "法改正・行政") {
    return (
      <g>
        {Array.from({ length: 5 }, (_, i) => (
          <rect key={i} x={18 + i * 36} y="18" width="12" height="84" fill="#fff" fillOpacity="0.16" />
        ))}
      </g>
    );
  }
  return (
    <g>
      <circle cx="156" cy="58" r="36" {...common} />
      <circle cx="156" cy="58" r="18" {...common} />
    </g>
  );
}

export function TopicThumb({ category, size }: { category: TopicCategory; size: "wide" | "square" }) {
  const frame = size === "wide" ? "aspect-video w-full" : "size-[92px]";
  return (
    <div className={`relative overflow-hidden ${frame}`} style={{ background: CATEGORY_COLOR[category] }} aria-hidden="true">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 200 112" preserveAspectRatio="xMidYMid slice">
        <Pattern category={category} />
      </svg>
      {size === "wide" ? (
        <p className="absolute bottom-2 left-3 text-[14px] font-bold text-white">{category}</p>
      ) : null}
    </div>
  );
}

export function TopicMedia({
  article,
  variant,
  priority = false,
  full = false,
}: {
  article: TopicArticle;
  variant: "wide" | "square";
  priority?: boolean;
  /** 記事ページでは横幅いっぱいに出す */
  full?: boolean;
}) {
  const src = variant === "square" ? article.imageSquare || article.image : article.image;
  const squareFromWide = variant === "square" && !article.imageSquare && Boolean(article.image);
  const objectPosition = squareFromWide ? article.imageSquarePosition || "center" : undefined;
  const wideBox = full ? "w-full overflow-hidden rounded-xl" : "w-full overflow-hidden rounded-xl md:w-[240px] md:shrink-0";
  if (!src) {
    return (
      <div className={variant === "wide" ? wideBox : "size-[92px] shrink-0 overflow-hidden rounded-xl"}>
        <TopicThumb category={article.category} size={variant} />
      </div>
    );
  }
  const wide = variant === "wide";
  return (
    <figure className={wide ? (full ? "w-full" : "w-full md:w-[240px] md:shrink-0") : "w-[92px] shrink-0"}>
      <div className={`overflow-hidden rounded-xl bg-strip ${wide ? "aspect-video w-full" : "size-[92px]"}`}>
        <img
          src={src}
          alt={topicImageAlt(article)}
          width={wide ? 1200 : 800}
          height={wide ? 675 : 800}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "low"}
          decoding="async"
          className="h-full w-full object-cover"
          style={objectPosition ? { objectPosition } : undefined}
          {...(wide && article.image
            ? {
                srcSet: `${article.image.replace(/\.webp$/, "-640.webp")} 640w, ${article.image} 1200w`,
                sizes: full ? "(min-width: 720px) 680px, 100vw" : "(min-width: 768px) 240px, 100vw",
              }
            : {})}
        />
      </div>
      <figcaption className="mt-1 text-[12px] leading-snug text-muted">{AI_CAPTION}</figcaption>
    </figure>
  );
}

export function TopicByline({ article }: { article: TopicArticle }) {
  return (
    <p className="mt-1 text-[12px] leading-relaxed text-muted">
      <span className="text-body">{topicSourceOrg(article)}</span>
      <span aria-hidden="true"> · </span>
      <time dateTime={article.publishedAt}>{topicDateLabel(article.publishedAt)}</time>
      <span aria-hidden="true"> · </span>
      <span data-topic-ago={article.publishedAt}>{topicAgoLabel(article.publishedAt)}</span>
    </p>
  );
}

function isCategoryAnchor(article: TopicArticle): boolean {
  return topicsByCategory(article.category)[0]?.id === article.id;
}

const DATE_PATTERN = /(\d{4}年\d{1,2}月\d{1,2}日|令和\d{1,2}年\d{1,2}月\d{1,2}日|令和\d{1,2}年\d{1,2}月|\d{1,2}月\d{1,2}日)/g;

/** 日付の表記だけを強調する。文字の追加や削除はしない */
export function TopicMarkedText({ text }: { text: string }) {
  const parts = text.split(DATE_PATTERN);
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <mark key={`${part}-${index}`} className="rounded bg-cta-tint px-0.5 font-bold text-ink">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

function TopicCardText({ article, titleClass }: { article: TopicArticle; titleClass: string }) {
  const ceo = topicCeo(article.id);
  return (
    <>
      <span className="text-[12px] font-bold" style={{ color: CATEGORY_COLOR[article.category] }}>
        {article.category}
      </span>
      <span className={`mt-1 block ${titleClass}`}>{topicHeadline(article)}</span>
      {ceo?.summary ? <span className="mt-1 block text-[14px] leading-[1.8] text-body">{ceo.summary}</span> : null}
      <TopicByline article={article} />
    </>
  );
}

export function TopicCluster({
  lead,
  related,
  priority = false,
}: {
  lead: TopicArticle;
  related: TopicArticle[];
  priority?: boolean;
}) {
  return (
    <section className="rounded-xl border border-black/10 bg-white p-4">
      <article id={isCategoryAnchor(lead) ? `topic-${lead.category}` : undefined} className="scroll-mt-32">
        <Link href={`/topics/${lead.id}`} className="grid grid-cols-1 items-start gap-4 no-underline md:grid-cols-[minmax(0,1fr)_240px]">
          <span className="order-2 min-w-0 md:order-1">
            <TopicCardText article={lead} titleClass={leadTitle} />
          </span>
          <span className="order-1 md:order-2">
            <TopicMedia article={lead} variant="wide" priority={priority} />
          </span>
        </Link>
      </article>
      {related.length > 0 ? (
        <ul className="mt-4 border-t border-black/10">
          {related.map((article) => (
            <li key={article.id} id={isCategoryAnchor(article) ? `topic-${article.category}` : undefined} className="scroll-mt-32 border-b border-black/10 last:border-b-0">
              <Link href={`/topics/${article.id}`} className="grid grid-cols-[minmax(0,1fr)_92px] items-start gap-4 py-4 no-underline">
                <span className="min-w-0">
                  <TopicCardText article={article} titleClass={cardTitle} />
                </span>
                <TopicMedia article={article} variant="square" />
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

export function TopicsLatest({ articles }: { articles: TopicArticle[] }) {
  return (
    <section className="rounded-xl border border-black/10 bg-white p-4" aria-labelledby="topic-latest">
      <h2 id="topic-latest" className="text-[16px] font-bold text-ink">
        最新
      </h2>
      <ol className="mt-2">
        {articles.map((article, index) => (
          <li key={article.id} className="border-b border-black/10 last:border-b-0">
            <Link href={`/topics/${article.id}`} className="grid grid-cols-[1.5rem_minmax(0,1fr)] items-start gap-3 py-3 no-underline">
              <span className="text-[14px] font-bold leading-snug text-muted">{index + 1}</span>
              <span className="min-w-0">
                <span className={`block ${cardTitle}`}>{topicHeadline(article)}</span>
                <TopicByline article={article} />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function TopicsSourceBox() {
  return (
    <section className="rounded-xl border border-black/10 bg-white p-4" aria-labelledby="topic-sources">
      <h2 id="topic-sources" className="text-[16px] font-bold text-ink">
        主な出典
      </h2>
      <ul className="mt-1">
        {TOPIC_OFFICIAL_SOURCES.map((source) => (
          <li key={source.url} className="border-b border-black/10 last:border-b-0">
            <a
              href={source.url}
              className="topic-url flex min-h-11 items-center text-[14px] font-bold text-primary-dark underline-offset-2 hover:underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              {source.name}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** ビルド時の「◯日前」を、開いた日の日本時間で置き換える */
export function TopicAgoScript() {
  const code = `(function(){
    function day(ms){return Math.floor((ms+9*60*60*1000)/86400000)}
    function label(iso){
      var published=Date.parse(iso+"T00:00:00+09:00");
      if(isNaN(published))return "";
      var days=day(Date.now())-day(published);
      if(days<=0)return "今日";
      return days+"日前";
    }
    document.querySelectorAll("[data-topic-ago]").forEach(function(el){
      var iso=el.getAttribute("data-topic-ago");
      var text=iso?label(iso):"";
      if(text)el.textContent=text;
    });
  })();`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}

export function topicCategoryColor(category: TopicCategory): string {
  return CATEGORY_COLOR[category];
}

export function TopicCeoBox({ ceo }: { ceo: TopicCeo }) {
  return (
    <section className="rounded-xl border border-black/10 bg-white p-4" aria-label="社長向けの要点">
      <h2 className="text-[16px] font-bold text-ink">要点</h2>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-[16px] leading-[1.8] text-body">
        {ceo.points.map((point) => (
          <li key={point}>
            <TopicMarkedText text={point} />
          </li>
        ))}
      </ul>
      <h2 className="mt-5 text-[16px] font-bold text-ink">企業への影響</h2>
      <p className="mt-2 text-[16px] leading-[1.8] text-body">{ceo.impact}</p>
      <h2 className="mt-5 text-[16px] font-bold text-ink">対応が必要なこと・期限</h2>
      <p className="mt-2 text-[16px] leading-[1.8] text-body">
        <TopicMarkedText text={ceo.action} />
      </p>
    </section>
  );
}

export function TopicCeoSources({ ceo }: { ceo: TopicCeo }) {
  return (
    <div className="rounded-xl border border-black/10 bg-white p-4">
      <h2 className="text-[16px] font-bold text-ink">出典</h2>
      <ul className="mt-3 space-y-4 text-[15px] leading-[1.8]">
        {ceo.sources.map((source) => (
          <li key={source.url}>
            <a href={source.url} className="font-bold text-primary-dark underline underline-offset-2" rel="noopener noreferrer" target="_blank">
              {source.name}
            </a>
            {source.date ? (
              <span className="mt-1 block">
                <mark className="rounded bg-cta-tint px-0.5 font-bold text-ink">{source.date}</mark>
              </span>
            ) : null}
            <span className="topic-url mt-1 block text-[12px] text-muted">{source.url}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
