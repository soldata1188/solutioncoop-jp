/**
 * ホームの実習生ポートレート帯。
 * 見出しは下書き。文言の確定は代表の承認待ち（プレビューのみ）。
 *
 * 写真の入れ方:
 * - 1枠は traineePhotos に足す。src が無い枠は灰色の丸を出す。
 * - src は web/public 配下の WebP（例: "/trainees/example.webp"）。
 * - 氏名・国籍・その他の個人情報は入れない。
 */

export type TraineePhoto = {
  /** 公開用の写真。未設定のあいだは枠だけ出す */
  src?: string;
  alt: string;
};

/** 見出しは下書き。文言の確定は代表の承認待ち。 */
export const traineeStripHeading =
  "当組合を通じて、多くの実習生が地域の企業で活躍しています。";

const pendingAlt = "実習生の写真（準備中）";

/** 帯に出す枠。src を足すと写真に切り替わる。 */
export const traineePhotos: TraineePhoto[] = [
  { alt: pendingAlt },
  { alt: pendingAlt },
  { alt: pendingAlt },
  { alt: pendingAlt },
  { alt: pendingAlt },
  { alt: pendingAlt },
  { alt: pendingAlt },
  { alt: pendingAlt },
  { alt: pendingAlt },
  { alt: pendingAlt },
];
