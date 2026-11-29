/**
 * ホームの最新情報。文章は支給された原文のままです（末尾のタグ行だけ外しています）。
 * カードを足すときは配列の先頭に足してください。外部へのリンクは付けません。
 * 写真があるカードは imageAlt を書き、public/news/{id}-320|480|640.avif と .webp を置きます。
 * 元画像の幅が 960px 以上のときだけ {id}-960.avif と .webp も置きます。引き伸ばしません。
 * 写真が無いカードは imageAlt を省くと、既存のロゴタイルになります。
 * カードに出す見出しは shortTitle。原文に無い事実を足した見出しは使いません。
 */
export type NewsItem = {
  /** ファイル名に使う識別子。公開URLには出しません */
  id: string;
  /** ISO 8601。確認できたときだけ。日付の無い活動写真には付けない */
  createdAt?: string;
  /** 内容から読み取れるときだけ。無ければ出しません */
  label?: string;
  /** 任意。原文にある事実だけで短くした見出し */
  shortTitle?: string;
  /** 原文。カードの本文としては出しません */
  text: string;
  /** 写真の代替テキスト。見出しの繰り返しにはしません */
  imageAlt?: string;
  /** 省略時は 320/480/640/960。元画像が 960 未満なら 960 を入れない */
  imageWidths?: readonly number[];
};

export const NEWS_IMAGE_WIDTHS = [320, 480, 640, 960] as const;

/** カードに出す見出し。短い見出しが無いときは原文の最初の文です。 */
export function newsCardTitle(item: NewsItem): string {
  return item.shortTitle ?? item.text.split("\n")[0] ?? item.text;
}

export function newsSrcSet(item: { id: string; imageWidths?: readonly number[] }, ext: "avif" | "webp"): string {
  const widths = item.imageWidths ?? NEWS_IMAGE_WIDTHS;
  return widths.map((width) => `/news/${item.id}-${width}.${ext} ${width}w`).join(", ");
}

export const newsItems: NewsItem[] = [
  {
    id: "activity-history",
    shortTitle: "堺の歴史学習",
    imageAlt: "歴史の展示の前に並ぶ実習生",
    imageWidths: [320, 480, 640, 960],
    text: "実習生が歴史の展示を見学し、日々の暮らしや地域の文化を学ぶ研修として実施しています。",
  },
  {
    id: "activity-sumo",
    shortTitle: "力士との交流",
    imageAlt: "力士と並ぶ集合写真",
    imageWidths: [320, 480, 640, 960],
    text: "実習生が力士と交流し、地域の文化に触れながら親睦を深める機会として実施しています。",
  },
  {
    id: "activity-traffic",
    shortTitle: "交通安全講習",
    imageAlt: "信号の絵を持って説明する人",
    imageWidths: [320, 480, 640],
    text: "実習生が信号の意味など交通のルールを学び、安全な日常生活に備えるための講習です。",
  },
  {
    id: "2124883354223005730",
    createdAt: "2026-11-23T15:10:44Z",
    label: "安全教育",
    shortTitle: "勤務初日の安全衛生教育",
    imageAlt: "作業着を着た実習生3人が室内で並んでいる",
    text: "入国後講習を終えた実習生が、受け入れ企業さまでの勤務初日を迎え、安全衛生教育に参加しました。\n現場での基本ルールや危険予知、保護具の正しい使い方などを学び、安全第一で仕事を始めます。\n当組合は、職場への定着まで企業さまとともに支援してまいります。",
  },
  {
    id: "2123979763694125181",
    createdAt: "2026-11-21T03:20:11Z",
    label: "入国後講習",
    shortTitle: "第64期生 入国後講習の修了式",
    imageAlt: "室内で画面を囲み、修了式に集まる人たち",
    text: "10月に来日した第64期生13名が、約1か月の入国後講習を修了し、修了式を行いました。\n日本語や生活ルール、安全について学んだ実習生たちは、これから受け入れ企業さまの建設現場で新たな一歩を踏み出します。\n当組合は職場への定着まで引き続き支援してまいります。",
  },
  {
    id: "2123325355390103858",
    createdAt: "2026-11-19T07:59:48Z",
    label: "技能実習",
    shortTitle: "技能検定基礎級に向けた勉強会",
    imageAlt: "机を囲み、用紙に向かって書き込む実習生",
    text: "技能実習1年目の実習生が定期的に当組合へ集まり、1年目修了時の技能検定基礎級に向けて勉強会を行っています。\n仕事と両立しながら、試験問題に真剣に取り組んでいます。\n当組合は試験対策も含め、実習生の成長を受け入れ企業さまとともに支えてまいります。",
  },
  {
    id: "2122243166518862017",
    createdAt: "2026-11-16T08:19:34Z",
    label: "左官",
    shortTitle: "左官職の求人に6名が面接",
    imageAlt: "番号入りのビブスを着けて並ぶ6人",
    text: "大阪市の受け入れ企業さまの左官職の求人に、6名の候補者が面接に臨みました。\n当組合は、面接から入国後講習、職場への定着まで、企業さまと候補者に寄り添ってサポートしてまいります。\n建設分野での外国人材の受け入れについて、お気軽にご相談ください。",
  },
  {
    id: "2120371714391736427",
    createdAt: "2026-11-11T04:23:05Z",
    label: "育成就労",
    shortTitle: "育成就労制度への準備のご案内",
    imageAlt: "椅子に座って説明を聞く参加者",
    text: "育成就労制度に向けて、企業さまが今できる準備として、現在の外国人材の受け入れ状況の整理と、最新情報の確認があります。当組合も準備中です。ご不明な点はお気軽にご相談ください。",
  },
  {
    id: "2119962685291090114",
    createdAt: "2026-11-10T01:17:45Z",
    label: "防災訓練",
    shortTitle: "防災訓練で消防車に乗車体験",
    imageAlt: "消防車のそばでポーズをとる2人",
    text: "堺市総合防災センターでの防災訓練の一コマです。\n訓練の合間には、本物の消防車にも乗車させていただきました。笑顔の中にも、日本の消防や防災への関心の高さがうかがえました。\n楽しみながら学ぶ経験が、日本での安全な暮らしにつながります。",
  },
  {
    id: "2119958431151083662",
    createdAt: "2026-11-10T01:00:51Z",
    label: "防災訓練",
    shortTitle: "堺市総合防災センターで防災訓練",
    imageAlt: "床のマットの上で腕を広げて訓練する人たち",
    text: "入国後講習(約1か月)の課外活動として、堺市総合防災センターで防災訓練に参加しました。\n地震や火災を想定した体験を通じて、災害時に身を守る行動を学びました。\n当組合は、生活面の備えも含めて受け入れ企業さまと実習生をサポートしてまいります。",
  },
  {
    id: "2119705192216264798",
    createdAt: "2026-11-09T08:14:34Z",
    label: "来日",
    shortTitle: "第64期生13名が来日しました",
    imageAlt: "堺市総合防災センターでの防災研修",
    text: "10月22日、第64期生13名が来日いたしました。\n受け入れ企業さま6社にて、とび職4名・建設機械施工4名・左官職5名が、建設現場での活躍に向けて歩み始めます。\n当組合は入国後講習から職場への定着まで、企業さまと実習生に寄り添ってサポートしてまいります。",
  },
];

/**
 * 見出し未定の写真。日付も本文も付けない。
 * TODO: 見出しはBossの確認待ち。印刷された文字がある写真だけ shortTitle を付けています。
 */
export type NewsPhotoTile = {
  id: string;
  shortTitle?: string;
  imageAlt: string;
  imageWidths: readonly number[];
  /** 4:3 以外の最大画像の高さ。無ければ幅の 3/4 */
  imageHeight?: number;
};

export const newsPhotos: NewsPhotoTile[] = [
  {
    id: "photo-01",
    imageAlt: "消防車の前での集合写真",
    imageWidths: [320, 480, 640, 960],
  },
  {
    id: "photo-02",
    shortTitle: "憲法施行記念式並びに表彰式",
    imageAlt: "表彰状を持つ男性と、式会場への案内板",
    imageWidths: [320, 480, 640, 960],
  },
  {
    id: "photo-03",
    imageAlt: "室内で椅子に座り、画面の説明を聞く参加者",
    imageWidths: [320, 480, 640, 960],
  },
  {
    id: "photo-04",
    imageAlt: "防災の展示パネルの前での集合写真",
    imageWidths: [320, 480, 640, 800],
  },
  {
    id: "photo-05",
    imageAlt: "床のマットの上で応急手当を練習する人たち",
    imageWidths: [320, 480, 640, 960],
  },
  {
    id: "photo-06",
    imageAlt: "机で書類に書き込む人たち",
    imageWidths: [320, 480, 640, 960],
  },
  {
    id: "photo-07",
    shortTitle: "憲法施行記念式並びに表彰式",
    imageAlt: "木目の壁を背景に正装で並ぶ集合写真",
    imageWidths: [320, 480, 640, 960],
    imageHeight: 539,
  },
];
