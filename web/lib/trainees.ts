/**
 * ホームの実習生ポートレート帯。
 * 見出しは下書き。文言の確定は代表の承認待ち（プレビューのみ）。
 *
 * いま入っている値は見本です。実在の人物ではありません。
 * 代表が公開用の値に差し替えます。氏名は敬称なしで書き、表示側が「さん」を足します。
 *
 * 写真の入れ方:
 * - photo は web/public 配下の WebP（例: "/trainees/example.webp"）。
 * - photo が無い枠は灰色の丸を出す。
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

const sampleName = "〇〇〇〇";
const sampleAge = 25;
const sampleNationality = "ベトナム";

/** 帯に出す枠。値は見本。photo を足すと写真に切り替わる。 */
export const traineePhotos: TraineeSlot[] = [
  { location: "大阪府堺市", job: "建設（型枠施工）", name: sampleName, age: sampleAge, nationality: sampleNationality },
  { location: "大阪府堺市", job: "建設（鉄筋施工）", name: sampleName, age: sampleAge, nationality: sampleNationality },
  { location: "大阪府岸和田市", job: "建設（とび）", name: sampleName, age: sampleAge, nationality: sampleNationality },
  { location: "大阪府堺市", job: "建設（左官）", name: sampleName, age: sampleAge, nationality: sampleNationality },
  { location: "大阪府泉佐野市", job: "機械金属（溶接）", name: sampleName, age: sampleAge, nationality: sampleNationality },
  { location: "大阪府堺市", job: "食品製造", name: sampleName, age: sampleAge, nationality: sampleNationality },
  { location: "大阪府貝塚市", job: "建設（型枠施工）", name: sampleName, age: sampleAge, nationality: sampleNationality },
  { location: "大阪府堺市", job: "機械金属（塗装）", name: sampleName, age: sampleAge, nationality: sampleNationality },
  { location: "大阪府岸和田市", job: "建設（型枠施工）", name: sampleName, age: sampleAge, nationality: sampleNationality },
  { location: "大阪府堺市", job: "食品製造（加工）", name: sampleName, age: sampleAge, nationality: sampleNationality },
];
