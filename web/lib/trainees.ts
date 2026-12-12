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
    age: 22,
    nationality: "ベトナム",
    job: "鉄筋施工",
    location: "兵庫県尼崎市",
  },
  {
    photo: "/trainees/trainee-02.webp",
    name: "タン・グエン",
    age: 22,
    nationality: "ベトナム",
    job: "鉄筋施工",
    location: "兵庫県尼崎市",
  },
  {
    photo: "/trainees/trainee-03.webp",
    name: "ゴ・バン・ズオン",
    age: 31,
    nationality: "ベトナム",
    job: "溶接",
    location: "大阪府泉佐野市",
  },
  {
    photo: "/trainees/trainee-04.webp",
    name: "グエン・バン・ズン",
    age: 20,
    nationality: "ベトナム",
    job: "溶接",
    location: "大阪府泉佐野市",
  },
  {
    photo: "/trainees/trainee-05.webp",
    name: "ゴ・バン・フック",
    age: 20,
    nationality: "ベトナム",
    job: "鉄筋施工",
    location: "兵庫県神戸市中央区",
  },
  {
    photo: "/trainees/trainee-06.webp",
    name: "ブイ・バン・トアン",
    age: 33,
    nationality: "ベトナム",
    job: "石材施工",
    location: "大阪府和泉市",
  },
  {
    photo: "/trainees/trainee-07.webp",
    name: "レ・バン・ズオン",
    age: 22,
    nationality: "ベトナム",
    job: "鉄筋施工",
    location: "兵庫県神戸市西区",
  },
  {
    photo: "/trainees/trainee-08.webp",
    name: "グエン・バン・フック",
    age: 20,
    nationality: "ベトナム",
    job: "鉄筋施工",
    location: "兵庫県神戸市西区",
  },
  {
    photo: "/trainees/trainee-09.webp",
    name: "グエン・バン・トゥアン",
    age: 26,
    nationality: "ベトナム",
    job: "鉄筋施工",
    location: "大阪府岸和田市",
  },
  {
    photo: "/trainees/trainee-10.webp",
    name: "グエン・バン・ドン",
    age: 22,
    nationality: "ベトナム",
    job: "鉄筋施工",
    location: "大阪府岸和田市",
  },
  {
    photo: "/trainees/trainee-11.webp",
    name: "ダオ・バン・ティン",
    age: 34,
    nationality: "ベトナム",
    job: "石材施工",
    location: "大阪府和泉市",
  },
  {
    photo: "/trainees/trainee-12.webp",
    name: "グエン・バン・ズオン",
    age: 19,
    nationality: "ベトナム",
    job: "溶接",
    location: "大阪府貝塚市",
  },
  {
    photo: "/trainees/trainee-13.webp",
    name: "グエン・バン・チュン",
    age: 24,
    nationality: "ベトナム",
    job: "溶接",
    location: "大阪府貝塚市",
  },
  {
    photo: "/trainees/trainee-14.webp",
    name: "ファム・バン・トゥ",
    age: 31,
    nationality: "ベトナム",
    job: "溶接",
    location: "大阪府貝塚市",
  },
  {
    photo: "/trainees/trainee-15.webp",
    name: "グエン・コン・フォン",
    age: 31,
    nationality: "ベトナム",
    job: "溶接",
    location: "大阪府貝塚市",
  },
  {
    photo: "/trainees/trainee-16.webp",
    name: "グエン・バン・クオン",
    age: 32,
    nationality: "ベトナム",
    job: "溶接",
    location: "大阪府貝塚市",
  },
  {
    photo: "/trainees/trainee-17.webp",
    name: "グエン・バン・ヒエウ",
    age: 33,
    nationality: "ベトナム",
    job: "溶接",
    location: "大阪府貝塚市",
  },
  {
    photo: "/trainees/trainee-18.webp",
    name: "レ・バン・ドン",
    age: 20,
    nationality: "ベトナム",
    job: "とび",
    location: "兵庫県伊丹市",
  },
  {
    photo: "/trainees/trainee-19.webp",
    name: "グエン・バン・タン",
    age: 22,
    nationality: "ベトナム",
    job: "とび",
    location: "兵庫県伊丹市",
  },
  {
    photo: "/trainees/trainee-20.webp",
    name: "レ・バン・タン",
    age: 19,
    nationality: "ベトナム",
    job: "とび",
    location: "兵庫県伊丹市",
  },
];
