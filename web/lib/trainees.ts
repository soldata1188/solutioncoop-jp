/**
 * ホームの実習生ポートレート帯。
 * 見出しは下書き。文言の確定は代表の承認待ち（プレビューのみ）。
 *
 * 氏名・年齢・画像は、公開の同意を得た実習生のものです。
 * 氏名は敬称なしで書き、表示側が「さん」を足します。
 *
 * 写真の入れ方:
 * - photo は web/public 配下の WebP（例: "/trainees/trainee-01.webp"）。
 * - ファイル名に個人名は入れない。
 * - photo が無い枠は灰色の角丸を出す。
 */

export type TraineeSlot = {
  /** 公開用の写真。未設定のあいだは枠だけ出す */
  photo?: string;
  location: string;
  job: string;
  /** 敬称なし */
  name: string;
  age?: number;
  nationality: string;
};

/** 見出しは下書き。文言の確定は代表の承認待ち。 */
export const traineeStripHeading =
  "当組合を通じて、多くの実習生が地域の企業で活躍しています。";

/** 帯に出す枠。公開の同意を得た実習生。この並びのまま出す。 */
export const traineePhotos: TraineeSlot[] = [
  {
    photo: "/trainees/trainee-01.webp",
    name: "タン・グエン",
    age: 38,
    nationality: "ベトナム",
    job: "ビルサッシ施工",
    location: "大阪府柏原市",
  },
  {
    photo: "/trainees/trainee-02.webp",
    name: "ジェリー・ブスカト",
    age: 32,
    nationality: "フィリピン",
    job: "工業包装",
    location: "大阪府大阪市天王寺区",
  },
  {
    photo: "/trainees/trainee-03.webp",
    name: "ジャップ・チャン",
    age: 22,
    nationality: "ベトナム",
    job: "表装",
    location: "大阪府堺市美原区",
  },
  {
    photo: "/trainees/trainee-04.webp",
    name: "エスコベル・フネラス",
    age: 34,
    nationality: "フィリピン",
    job: "冷凍空気調和機器施工",
    location: "大阪府大阪市西淀川区",
  },
  {
    photo: "/trainees/trainee-05.webp",
    name: "ホアン・レー",
    age: 26,
    nationality: "ベトナム",
    job: "建築板金",
    location: "兵庫県神戸市東灘区",
  },
  {
    photo: "/trainees/trainee-06.webp",
    name: "ロメル・アクサラン",
    age: 34,
    nationality: "フィリピン",
    job: "内装仕上げ施工",
    location: "大阪府富田林市",
  },
  {
    photo: "/trainees/trainee-07.webp",
    name: "フイ・グエン",
    age: 26,
    nationality: "ベトナム",
    job: "機械板金",
    location: "大阪府和泉市",
  },
  {
    photo: "/trainees/trainee-08.webp",
    name: "タン・グエン",
    age: 28,
    nationality: "ベトナム",
    job: "機械加工",
    location: "大阪府堺市中区",
  },
  {
    photo: "/trainees/trainee-09.webp",
    name: "ロン・グエン",
    age: 38,
    nationality: "ベトナム",
    job: "型枠施工",
    location: "和歌山県和歌山市",
  },
  {
    photo: "/trainees/trainee-10.webp",
    name: "タイ・ホアン",
    age: 38,
    nationality: "ベトナム",
    job: "溶接",
    location: "大阪府堺市西区",
  },
  {
    photo: "/trainees/trainee-11.webp",
    name: "ハイン・グエン",
    age: 22,
    nationality: "ベトナム",
    job: "建築大工",
    location: "大阪府堺市東区",
  },
  {
    photo: "/trainees/trainee-12.webp",
    name: "チョン・レー",
    age: 22,
    nationality: "ベトナム",
    job: "鉄工",
    location: "大阪府門真市",
  },
  {
    photo: "/trainees/trainee-13.webp",
    name: "アンレス・セプティアン",
    age: 19,
    nationality: "インドネシア",
    job: "機械検査",
    location: "大阪府大東市",
  },
  {
    photo: "/trainees/trainee-14.webp",
    name: "ラマ・ナスカ",
    age: 20,
    nationality: "インドネシア",
    job: "鉄筋施工",
    location: "大阪府吹田市",
  },
  {
    photo: "/trainees/trainee-15.webp",
    name: "トウイ・ホー",
    age: 20,
    nationality: "ベトナム",
    job: "プラスチック成形",
    location: "大阪府泉大津市",
  },
  {
    photo: "/trainees/trainee-16.webp",
    name: "マイン・ホアン",
    age: 24,
    nationality: "ベトナム",
    job: "製本",
    location: "京都府京都市右京区",
  },
  {
    photo: "/trainees/trainee-17.webp",
    name: "リジュワン・セティアワン",
    age: 28,
    nationality: "インドネシア",
    job: "左官",
    location: "大阪府大阪狭山市",
  },
  {
    photo: "/trainees/trainee-18.webp",
    name: "アリアン・ウタマ",
    age: 23,
    nationality: "インドネシア",
    job: "とび",
    location: "京都府久世郡久御山町",
  },
  {
    photo: "/trainees/trainee-19.webp",
    name: "ホアン・グエン",
    age: 25,
    nationality: "ベトナム",
    job: "塗装",
    location: "大阪府大阪市都島区",
  },
  {
    photo: "/trainees/trainee-20.webp",
    name: "ソムヘン・ホム",
    age: 29,
    nationality: "カンボジア",
    job: "建設機械施工",
    location: "神奈川県横浜市港南区",
  },
];
