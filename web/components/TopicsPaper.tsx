import Link from "next/link";
import type { ReactNode } from "react";
import { loadDefaultJapaneseParser } from "budoux";
import {
  TOPIC_CATEGORIES,
  TOPIC_SECTION,
  topicCeo,
  topicCommentView,
  topicDateLabel,
  topicHeadline,
  topicsByCategory,
  type TopicArticle,
  type TopicCeo,
} from "@/lib/topics";

const jaParser = loadDefaultJapaneseParser();

const DIGIT = "[0-9０-９]";
const DATE_PATTERN = new RegExp(
  `(令和${DIGIT}{1,2}年${DIGIT}{1,2}月${DIGIT}{1,2}日|${DIGIT}{4}年${DIGIT}{1,2}月${DIGIT}{1,2}日|令和${DIGIT}{1,2}年${DIGIT}{1,2}月|${DIGIT}{4}年${DIGIT}{1,2}月|${DIGIT}{1,2}月${DIGIT}{1,2}日|令和${DIGIT}{1,2}年度)(まで)?`,
  "g",
);

function phraseSpans(text: string, keyPrefix: string) {
  if (!text) return null;
  const chunks = jaParser.parse(text);
  return chunks.map((chunk, index) => (
    <span key={`${keyPrefix}-${index}`}>
      {chunk}
      {index < chunks.length - 1 ? <wbr /> : null}
    </span>
  ));
}

export function TopicPhrase({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  const pattern = new RegExp(DATE_PATTERN.source, "g");
  let cursor = 0;
  let index = 0;
  for (const match of text.matchAll(pattern)) {
    const start = match.index ?? 0;
    if (start > cursor) nodes.push(<span key={`t${index}`}>{phraseSpans(text.slice(cursor, start), `t${index}`)}</span>);
    const date = match[1] ?? "";
    const suffix = match[2] ?? "";
    nodes.push(
      <span key={`d${index}`} className="topic-date-keep">
        {date}
        {suffix}
      </span>,
    );
    cursor = start + match[0].length;
    index += 1;
  }
  if (cursor < text.length) nodes.push(<span key={`t${index}`}>{phraseSpans(text.slice(cursor), `t${index}`)}</span>);
  return (
    <span className="topic-ja" lang="ja">
      {nodes}
    </span>
  );
}

function dateNodes(text: string, emphasizeDates: boolean) {
  const nodes: ReactNode[] = [];
  const pattern = new RegExp(DATE_PATTERN.source, "g");
  let cursor = 0;
  let index = 0;
  for (const match of text.matchAll(pattern)) {
    const start = match.index ?? 0;
    if (start > cursor) nodes.push(<span key={`t${index}`}>{text.slice(cursor, start)}</span>);
    const date = match[1] ?? "";
    const suffix = match[2] ?? "";
    nodes.push(
      <span key={`d${index}`} className="topic-date-keep">
        {emphasizeDates ? <strong className="topic-date">{date}</strong> : date}
        {suffix}
      </span>,
    );
    cursor = start + match[0].length;
    index += 1;
  }
  if (cursor < text.length) nodes.push(<span key={`t${index}`}>{text.slice(cursor)}</span>);
  return nodes;
}

/** 本文。通常の日本語の折り返し。日付だけは分割しない。 */
export function TopicText({ text, emphasizeDates = false }: { text: string; emphasizeDates?: boolean }) {
  return <>{dateNodes(text, emphasizeDates)}</>;
}

export const TOPIC_OFFICIAL_SOURCES = [
  { name: "出入国在留管理庁", url: "https://www.moj.go.jp/isa/" },
  { name: "厚生労働省", url: "https://www.mhlw.go.jp/" },
  { name: "外国人技能実習機構", url: "https://www.otit.go.jp/" },
] as const;

export function TopicsMasthead({ date }: { date: string }) {
  return (
    <header className="border-b border-[#e8e8e8] bg-white py-8 text-left">
      <h1 className="text-[24px] font-bold leading-snug text-[#222] sm:text-[28px]">{TOPIC_SECTION}</h1>
      <p className="mt-4 max-w-[40em] text-[16px] leading-[1.9] text-[#222]">官公庁が公表した内容の要約です。</p>
      <p className="topic-meta mt-4">
        掲載日{" "}
        <time dateTime={date}>{topicDateLabel(date)}</time>
      </p>
    </header>
  );
}

export function TopicIndexList({ articles }: { articles: TopicArticle[] }) {
  return (
    <ol>
      {articles.map((article) => {
        const ceo = topicCeo(article.id);
        const anchor = topicsByCategory(article.category)[0]?.id === article.id ? `topic-${article.category}` : undefined;
        return (
          <li key={article.id} id={anchor} className="scroll-mt-24 border-b border-[#e8e8e8] bg-white py-8 text-left">
            <p className="topic-meta">
              <time dateTime={article.publishedAt}>{topicDateLabel(article.publishedAt)}</time>
              <span aria-hidden="true"> · </span>
              <span>{article.category}</span>
            </p>
            <h2 className="mt-2 text-[18px] font-bold leading-snug sm:text-[20px]">
              <Link href={`/topics/${article.id}`} className="topic-link">
                <TopicPhrase text={topicHeadline(article)} />
              </Link>
            </h2>
            {ceo?.summary ? (
              <p className="topic-body topic-summary mt-4 text-[16px] leading-[1.9] text-[#222]">
                <TopicText text={ceo.summary} />
              </p>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}

export function TopicCategoryNav() {
  return (
    <nav aria-label="カテゴリ" className="border-b border-[#e8e8e8] bg-white">
      <ul className="flex flex-wrap gap-x-6 gap-y-2 py-4 text-left">
        {TOPIC_CATEGORIES.map((category) => (
          <li key={category}>
            <a href={`#topic-${category}`} className="topic-nav inline-flex min-h-11 items-center text-[14px]">
              {category}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function TopicComment({ ceo }: { ceo: TopicCeo }) {
  const view = topicCommentView(ceo);
  if (!view) return null;
  const rest = view.label ? view.text.slice(view.label.length) : view.text;
  return (
    <aside className="topic-comment" aria-label={view.heading}>
      <p className="topic-comment-heading">{view.heading}</p>
      <p className="topic-body">
        {view.label ? (
          <>
            <strong className="topic-comment-label">{view.label}</strong>
            <br />
            <TopicText text={rest} />
          </>
        ) : (
          <TopicText text={view.text} />
        )}
      </p>
    </aside>
  );
}

export function TopicCeoSources({ ceo }: { ceo: TopicCeo }) {
  return (
    <div className="bg-white text-left">
      <h2 className="topic-h2">出典</h2>
      <ul className="topic-body space-y-8">
        {ceo.sources.map((source) => (
          <li key={source.url}>
            <a href={source.url} className="topic-link" rel="noopener noreferrer" target="_blank">
              <TopicText text={source.name} />
            </a>
            {source.date ? (
              <span className="topic-date-line mt-2 block text-[#222]">
                <strong className="topic-date topic-date-keep">{source.date}</strong>
              </span>
            ) : null}
            <span className="topic-url topic-meta mt-2 block">{source.url}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
