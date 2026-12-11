/**
 * ホームの実習生ポートレート帯。
 * 見出しは下書き。文言の確定は代表の承認待ち（プレビューのみ）。
 *
 * いま入っている氏名・年齢・画像は見本です。実在の人物ではありません。
 * 画像はフラットなイメージイラストです。代表が公開用の値に差し替えます。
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

/** 帯に出す枠。氏名・画像は見本。photo を差し替えると公開用の画像に切り替わる。 */
export const traineePhotos: TraineeSlot[] = [
  {
    photo: "/trainees/trainee-01.webp",
    name: "ホアン・ヴァン・ナム",
    age: 26,
    nationality: "ベトナム",
    job: "建設機械施工",
    location: "大阪府堺市西区",
  },
  {
    photo: "/trainees/trainee-02.webp",
    name: "ブイ・ドゥック・アイン",
    age: 24,
    nationality: "ベトナム",
    job: "建設機械施工",
    location: "千葉県船橋市",
  },
  {
    photo: "/trainees/trainee-03.webp",
    name: "ファム・ヴァン・クオン",
    age: 29,
    nationality: "ベトナム",
    job: "建設機械施工",
    location: "大阪府堺市堺区",
  },
  {
    photo: "/trainees/trainee-04.webp",
    name: "チャン・ティ・フォン",
    age: 23,
    nationality: "ベトナム",
    job: "塗装",
    location: "大阪府大阪市都島区",
  },
  {
    photo: "/trainees/trainee-05.webp",
    name: "ボー・ヴァン・カイン",
    age: 27,
    nationality: "ベトナム",
    job: "とび",
    location: "京都府久世郡久御山町",
  },
  {
    photo: "/trainees/trainee-06.webp",
    name: "マイ・ヴァン・ロン",
    age: 25,
    nationality: "ベトナム",
    job: "製本",
    location: "京都府京都市右京区",
  },
  {
    photo: "/trainees/trainee-07.webp",
    name: "ダン・ティ・ガー",
    age: 21,
    nationality: "ベトナム",
    job: "プラスチック成形",
    location: "大阪府泉大津市",
  },
  {
    photo: "/trainees/trainee-08.webp",
    name: "アディ・プラタマ",
    age: 28,
    nationality: "インドネシア",
    job: "左官",
    location: "大阪府堺市北区",
  },
  {
    photo: "/trainees/trainee-09.webp",
    name: "マリア・サントス",
    age: 30,
    nationality: "フィリピン",
    job: "機械検査",
    location: "大阪府大東市",
  },
  {
    photo: "/trainees/trainee-10.webp",
    name: "ソク・ヴィチア",
    age: 22,
    nationality: "カンボジア",
    job: "建設機械施工",
    location: "神奈川県横浜市港南区",
  },
];
