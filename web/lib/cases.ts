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
};

export const caseCards: CaseCard[] = [
  {
    id: "site-steel",
    src: "/images/cases/machining-guidance.webp",
    avifSrc: "/images/cases/machining-guidance.avif",
    alt: "金属加工の現場で実習指導を行う様子",
    tag: "大阪府・工業製品製造業",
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
    width: 1200,
    height: 900,
  },
  {
    id: "plastic-seikei",
    src: "/images/cases/plastic-seikei.webp",
    avifSrc: "/images/cases/plastic-seikei.avif",
    alt: "射出成形機の操作盤を操作する作業者の後ろ姿",
    tag: "プラスチック成形",
    width: 1200,
    height: 900,
  },
  {
    id: "doboku",
    src: "/images/cases/doboku.webp",
    alt: "掘削した地面に、鉄筋を立てた円形の基礎と木製の土留めが並ぶ土木工事の現場",
    tag: "土木",
    width: 1200,
    height: 900,
  },
  {
    id: "katawaku",
    src: "/images/cases/katawaku.webp",
    alt: "木製の型枠の内側に、格子状の鉄筋が組まれている様子",
    tag: "型枠工事",
    width: 1200,
    height: 900,
  },
  {
    id: "woodwork-cabinet",
    src: "/images/cases/woodwork-cabinet.webp",
    avifSrc: "/images/cases/woodwork-cabinet.avif",
    alt: "木製の棚を組み立てた工場での実習生",
    tag: "家具製造",
    width: 1000,
    height: 750,
  },
  {
    id: "large-lathe",
    src: "/images/cases/large-lathe.webp",
    avifSrc: "/images/cases/large-lathe.avif",
    alt: "大型旋盤で長尺の金属部品を加工する現場",
    tag: "機械加工",
    width: 1000,
    height: 750,
  },
  {
    id: "scaffolding",
    src: "/images/cases/scaffolding.webp",
    avifSrc: "/images/cases/scaffolding.avif",
    alt: "足場を組み立てる作業員",
    tag: "建設・とび",
    width: 1000,
    height: 750,
  },
  {
    id: "concrete-truck",
    src: "/images/cases/concrete-truck.webp",
    avifSrc: "/images/cases/concrete-truck.avif",
    alt: "建築現場に停車したコンクリートミキサー車",
    tag: "建設・コンクリート工事",
    width: 1200,
    height: 900,
  },
  {
    id: "steel-welding",
    src: "/images/cases/steel-welding.webp",
    avifSrc: "/images/cases/steel-welding.avif",
    alt: "鋼材の溶接作業を行う実習生",
    tag: "溶接",
    width: 800,
    height: 600,
  },
  {
    id: "interior-framing",
    src: "/images/cases/interior-framing.webp",
    avifSrc: "/images/cases/interior-framing.avif",
    alt: "天井下地の木材を組んだ内装工事の現場",
    tag: "建設・内装",
    width: 1000,
    height: 750,
  },
];
