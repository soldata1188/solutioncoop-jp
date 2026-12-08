/**
 * 外国人材ニュース（/topics）の記事。
 * ホームの「組合の日々の活動」（/news）とは別のデータです。
 *
 * 新しい記事の追加手順:
 * 1. 出入国在留管理庁・厚生労働省・外国人技能実習機構など、公的機関の原文を開く。
 * 2. ページに書かれた公開日と、そのページのURLを控える。日付かURLを確認できないものは追加しない。
 * 3. 下の topicArticles の先頭に1件追加する。id は英小文字とハイフンのみで、既存と重複させない。
 * 4. category は TOPIC_CATEGORIES のどれか一つ。publishedAt は出典の日付（YYYY-MM-DD）。
 * 5. summary は原文の転載ではなく、確認できた事実だけの短い要約にする。数値や引用は出典に書いてあるものだけ。
 * 6. web で npm run build すると、/topics と /topics/<id>、サイトマップに載ります。写真は使いません。
 *
 * 当組合自身の育成就労の受入れに触れるときは「育成就労制度に向けて準備中」とだけ書きます。
 */

export const TOPIC_SECTION = "外国人材ニュース";

export const TOPIC_CATEGORIES = ["育成就労", "特定技能", "技能実習", "法改正・行政", "業界動向"] as const;

export type TopicCategory = (typeof TOPIC_CATEGORIES)[number];

export type TopicArticle = {
  id: string;
  title: string;
  category: TopicCategory;
  /** 出典に記載された公開日（YYYY-MM-DD） */
  publishedAt: string;
  sourceName: string;
  sourceUrl: string;
  /** 確認できた事実だけの要約。原文の長い転載はしない */
  summary: string[];
};

export const topicArticles: TopicArticle[] = [
  {
    id: "industrial-products-guidelines",
    title: "工業製品製造業分野の育成就労運用要領が改正されました",
    category: "法改正・行政",
    publishedAt: "2026-12-07",
    sourceName: "外国人技能実習機構",
    sourceUrl: "https://www.otit.go.jp/news/cat2/ff4abb9fd3db463495ad1b17d15d5a8eba43ee1d.html",
    summary: [
      "外国人技能実習機構は、2026年12月7日、育成就労制度の分野別運用要領のうち、工業製品製造業分野を改正したと発表しました。",
      "改正の中身は、同機構が案内する分野別運用要領のページで、工業製品製造業分野の欄から確認できます。本記事では改正箇所の条文は転載していません。",
    ],
  },
  {
    id: "agriculture-guidelines",
    title: "農業分野の育成就労運用要領が掲載されました",
    category: "業界動向",
    publishedAt: "2026-11-26",
    sourceName: "出入国在留管理庁",
    sourceUrl: "https://www.moj.go.jp/isa/applications/index_00005",
    summary: [
      "出入国在留管理庁は、育成就労制度のページの更新情報で、2026年11月26日に農業分野の分野別運用要領を掲載したと公表しました。",
      "掲載された要領の本文は、同庁の育成就労制度のページから確認できます。",
    ],
  },
  {
    id: "construction-guidelines",
    title: "建設分野の育成就労運用要領が公表されました",
    category: "育成就労",
    publishedAt: "2026-11-20",
    sourceName: "外国人技能実習機構",
    sourceUrl: "https://www.otit.go.jp/news/cat2/b8b3a9d6c3fcd967c8dc26a5538b31599ee312b0.html",
    summary: [
      "外国人技能実習機構は、2026年11月20日、育成就労制度の分野別運用要領に建設分野を公表したと発表しました。",
      "出入国在留管理庁の育成就労制度の更新情報にも、同日、建設分野の運用要領を掲載した旨が記されています。要領の本文は、出典が案内する建設分野の欄で確認できます。",
    ],
  },
  {
    id: "organization-name-leaflet",
    title: "令和9年4月からの機構名変更を知らせるリーフレットが掲載されました",
    category: "技能実習",
    publishedAt: "2026-11-19",
    sourceName: "外国人技能実習機構",
    sourceUrl: "https://www.otit.go.jp/news/cat2/8932472600e12b77c3d490a74b75f5db550af9c3.html",
    summary: [
      "外国人技能実習機構は、2026年11月19日、周知用のリーフレットを掲載したと発表しました。",
      "リーフレットの題名は「令和9年4月から外国人技能実習機構は外国人育成就労機構に生まれ変わります」です。詳細は出典のページから確認できます。",
    ],
  },
  {
    id: "employment-contract-forms",
    title: "雇用契約書・雇用条件書の参考様式が改正されました",
    category: "技能実習",
    publishedAt: "2026-11-11",
    sourceName: "外国人技能実習機構",
    sourceUrl: "https://www.otit.go.jp/news/cat3/e084be01714d61c54a80f50070fda178998aa249.html",
    summary: [
      "外国人技能実習機構は、2026年11月11日、技能実習制度の「雇用契約書及び雇用条件書」（参考様式第1-14号）と、育成就労制度の「雇用契約書及び雇用条件書」（参考様式第1-2号）の改正を発表しました。",
      "同機構の案内では、2026年10月1日のパートタイム・有期雇用労働法施行規則の改正を受けたものとされています。様式の記入例や条文は、出典の原文でご確認ください。",
    ],
  },
  {
    id: "acceptance-outlook",
    title: "特定技能1号と育成就労の受入れ見込数が資料に示されています",
    category: "特定技能",
    publishedAt: "2026-05-15",
    sourceName: "厚生労働省",
    sourceUrl: "https://www.mhlw.go.jp/content/11601000/001700344.pdf",
    summary: [
      "厚生労働省が2026年5月15日の職業安定分科会に示した資料には、令和11年3月末までの受入れ見込数として、特定技能1号が80万5,700人、育成就労が42万6,200人、合計が123万1,900人と記載されています。",
      "同じ資料では、育成就労の受入れは令和9年4月の制度開始からとされています。数値の根拠や分野ごとの内訳は、出典の資料でご確認ください。",
    ],
  },
];

export function topicById(id: string): TopicArticle | undefined {
  return topicArticles.find((item) => item.id === id);
}

export function topicDateLabel(iso: string): string {
  const [year, month, day] = iso.split("-");
  if (!year || !month || !day) return iso;
  return `${year}年${Number(month)}月${Number(day)}日`;
}

export function topicsByCategory(category: TopicCategory): TopicArticle[] {
  return topicArticles.filter((item) => item.category === category);
}

export function relatedTopics(article: TopicArticle, limit = 3): TopicArticle[] {
  const same = topicArticles.filter((item) => item.id !== article.id && item.category === article.category);
  const rest = topicArticles.filter((item) => item.id !== article.id && item.category !== article.category);
  return [...same, ...rest].slice(0, limit);
}

/** 掲載日が新しい順 */
export function topicsNewestFirst(): TopicArticle[] {
  return [...topicArticles].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}
