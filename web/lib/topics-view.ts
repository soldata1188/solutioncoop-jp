/**
 * 制度情報の画面用の形。本文の文言はここでは作らない。
 * body は文字列（段落）か { list: string[] }（箇条書き）。
 * 出典の名前は原稿のまま。日付は名前に含まれていなければ一度だけ足す。
 */

export type TopicBodyList = { list: readonly string[] };
export type TopicBodyBlock = string | TopicBodyList;

export type TopicSourceInput = {
  name?: string | null;
  url?: string | null;
  date?: string | null;
};

export type TopicSourceView = {
  label: string;
  url: string;
  date: string | null;
};

function present(value: unknown): string | null {
  if (typeof value !== "string") return null;
  if (value.trim() === "") return null;
  return value;
}

export function isTopicListBlock(block: TopicBodyBlock): block is TopicBodyList {
  return typeof block === "object" && block !== null && Array.isArray(block.list);
}

/** 原稿の body を、空要素を除いた表示順のまま返す。見出しは形に無い。 */
export function topicBodyBlocks(body: readonly unknown[] | null | undefined): TopicBodyBlock[] {
  if (!Array.isArray(body)) return [];
  const blocks: TopicBodyBlock[] = [];
  for (const block of body) {
    if (typeof block === "string") {
      const text = present(block);
      if (text) blocks.push(text);
      continue;
    }
    if (!block || typeof block !== "object" || !("list" in block)) continue;
    const raw = (block as { list?: unknown }).list;
    if (!Array.isArray(raw)) continue;
    const items = raw.map((item) => present(item)).filter((item): item is string => item !== null);
    if (items.length > 0) blocks.push({ list: items });
  }
  return blocks;
}

/** 全角数字を半角にし、空白を除く。日付の重複判定だけに使う。 */
export function foldTopicText(value: string): string {
  return value.replace(/[０-９]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0)).replace(/\s+/g, "");
}

function hostOf(url: string): string | null {
  try {
    const host = new URL(url).hostname.toLowerCase().replace(/^www\./, "");
    return host || null;
  } catch {
    return null;
  }
}

function hostsMatch(target: string, known: string): boolean {
  return target === known || target.endsWith(`.${known}`) || known.endsWith(`.${target}`);
}

function publisherKey(name: string): string {
  const head = name.split("「")[0]?.trim() ?? "";
  return head || name.trim();
}

function labelFromKnown(url: string, known: readonly TopicSourceInput[], fallbackTitle: string): string {
  const host = hostOf(url);
  if (!host) return fallbackTitle;
  const labels = new Set<string>();
  for (const source of known) {
    const name = present(source.name);
    const knownUrl = present(source.url);
    if (!name || !knownUrl) continue;
    const knownHost = hostOf(knownUrl);
    if (!knownHost || !hostsMatch(host, knownHost)) continue;
    labels.add(publisherKey(name));
  }
  if (labels.size === 1) return [...labels][0];
  return fallbackTitle;
}

/**
 * 出典。名前は原稿のままリンクする。
 * date と同じ日付が名前に既にあるときは、日付行を足さない。
 * 名前が無いときは、既存データの同じホストの機関名が一つに定まる場合だけそれを使い、決まらなければ fallbackTitle。
 */
export function topicSourceViews(
  sources: readonly TopicSourceInput[],
  options: { fallbackTitle: string; known?: readonly TopicSourceInput[] },
): TopicSourceView[] {
  const known = options.known ?? sources;
  const views: TopicSourceView[] = [];
  for (const source of sources) {
    const url = present(source.url);
    if (!url) continue;
    const name = present(source.name);
    const label = name ?? labelFromKnown(url, known, options.fallbackTitle);
    const date = present(source.date);
    const showDate = date !== null && !foldTopicText(label).includes(foldTopicText(date));
    views.push({ label, url, date: showDate ? date : null });
  }
  return views;
}
