/**
 * ホームの表彰。
 * 令和8年の知事表彰は代表確認済み（web/lib/site.ts の org.award と沿革）。
 * 1枚目の写真は表彰状。日付と氏名は表彰状の記載（代表が確認）。
 *
 * 古い原稿の別の表彰は、記載が食い違うか未確認のため出さない。
 */
export type AwardCard = {
  id: string;
  /** 見出しの上のラベル。JSON-LD の award と同じ文言を残す */
  label?: string;
  /** カードの見出し。副写真では出さない */
  title?: string;
  /** 見出しの下、または副写真の説明 */
  caption?: string;
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    /** object-position。顔と表彰状の両方が入る位置 */
    position?: string;
  };
};

export const awardCards: AwardCard[] = [
  {
    id: "reiwa8-hyoshojo",
    label: "令和8年 大阪府知事表彰",
    title: "令和8年5月3日 大阪府知事表彰（理事長 新 雅志）",
    caption: "多年産業の発展に尽力され、その功績顕著であることにより表彰",
    image: {
      src: "/images/awards/reiwa8-hyoshojo.webp",
      alt: "大阪府知事からの表彰状を持つ理事長 新 雅志",
      width: 1200,
      height: 900,
      position: "center",
    },
  },
  {
    id: "reiwa8-governor",
    caption: "憲法施行記念式並びに表彰式",
    image: {
      src: "/images/awards/reiwa8-osaka-chiji.webp",
      alt: "憲法施行記念式並びに表彰式の舞台。日の丸と大阪府の旗が掲げられ、演台で表彰状が手渡されている",
      width: 1200,
      height: 900,
    },
  },
];
