/**
 * ホームの表彰。
 * 令和8年の知事表彰は代表確認済み（web/lib/site.ts の org.award と沿革）。
 * 写真は代表から渡された式の一枚。日付・氏名・表彰の理由は書かない。
 *
 * 古い原稿の別の表彰は、記載が食い違うか未確認のため出さない。
 */
export type AwardCard = {
  id: string;
  /** カードの見出し */
  title: string;
  /** 見出しの下の一行 */
  caption: string;
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

export const awardCards: AwardCard[] = [
  {
    id: "reiwa8-governor",
    title: "令和8年 大阪府知事表彰",
    caption: "憲法施行記念式並びに表彰式",
    image: {
      src: "/images/awards/reiwa8-osaka-chiji.webp",
      alt: "憲法施行記念式並びに表彰式の舞台。日の丸と大阪府の旗が掲げられ、演台で表彰状が手渡されている",
      width: 1200,
      height: 900,
    },
  },
];
