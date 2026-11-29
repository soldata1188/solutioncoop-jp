/**
 * 受入れ事例の写真（既存サイト index16.html の事例欄に使われていた写真と業種・地域の記載）。
 * 企業名・人数・ご感想は未確認のため掲載しません。
 * 出典: ebf987b^ の web/app/page.tsx と web/lib/images.ts。
 * 見出し tag/sub は育成就労の公式の分野・業務区分名（出入国在留管理庁 別紙６）。
 * 公式の区分に当てはまらないカードは原文の見出しを残す。alt は写真の説明のまま。
 */
export type CaseCard = {
  id: string;
  src: string;
  /** AVIF があるときは picture で先に出す */
  avifSrc?: string;
  alt: string;
  /** カードの見出し。地域がある場合は「地域・分野」、ない場合は分野名。 */
  tag: string;
  /** 育成就労の業務区分（分野と名称が異なるときだけ出す） */
  sub?: string;
  width: number;
  height: number;
  /** 仮画像のときだけ出す。実写真に差し替えたら外す */
  imageNote?: string;
  /** 見出しの下の説明。無いカードは出さない */
  description?: string;
};

export const caseCards: CaseCard[] = [
  {
    id: "site-steel",
    src: "/images/cases/machining-guidance.webp",
    avifSrc: "/images/cases/machining-guidance.avif",
    alt: "金属加工の現場で実習指導を行う様子",
    tag: "大阪府・工業製品製造業",
    sub: "機械金属加工",
    width: 1200,
    height: 900,
  },
  {
    id: "site-excavation",
    src: "/images/site-excavation.webp",
    alt: "土留めの木製矢板と配管が見える、掘削中の土木工事の現場",
    tag: "大阪府・建設",
    sub: "土木",
    width: 800,
    height: 533,
  },
  {
    id: "site-interior",
    src: "/images/site-building-interior.webp",
    alt: "照明や資材、作業台が置かれた、内装工事中の広い建物内部",
    tag: "京都府・建設",
    sub: "建築",
    width: 800,
    height: 533,
  },
  {
    id: "case-kensetsu",
    src: "/images/cases/heat-treatment.webp",
    avifSrc: "/images/cases/heat-treatment.avif",
    alt: "熱処理炉と作業用の箱が並ぶ工場の様子",
    tag: "工業製品製造業",
    sub: "機械金属加工",
    width: 1200,
    height: 900,
  },
  {
    id: "case-kikai-kinzoku",
    src: "/images/cases/cnc-lathe.webp",
    avifSrc: "/images/cases/cnc-lathe.avif",
    alt: "CNC旋盤の操作盤を扱う様子",
    tag: "工業製品製造業",
    sub: "機械金属加工",
    width: 1200,
    height: 900,
  },
  {
    id: "case-naisou-tosou",
    src: "/images/cases/tatami.webp",
    avifSrc: "/images/cases/tatami.avif",
    alt: "畳の製造ラインで作業する様子",
    tag: "製造業",
    description: "実習生が製造の現場で作業に従事し、受入れ先での就労を通じて技能を身につけています。",
    width: 1200,
    height: 900,
  },
  {
    id: "doboku",
    src: "/images/cases/doboku.webp",
    alt: "掘削した地面に、鉄筋を立てた円形の基礎と木製の土留めが並ぶ土木工事の現場",
    tag: "土木",
    description: "実習生が土木の現場で掘削や基礎の作業に従事し、受入れ先での就労に取り組んでいます。",
    width: 1200,
    height: 900,
  },
  {
    id: "katawaku",
    src: "/images/cases/katawaku.webp",
    alt: "木製の型枠の内側に、格子状の鉄筋が組まれている様子",
    tag: "型枠工事",
    description: "実習生が型枠工事の現場で型枠の組立てなどの作業に従事し、受入れ先での就労に取り組んでいます。",
    width: 1200,
    height: 900,
  },
];
