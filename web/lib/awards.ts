/**
 * ホームの表彰。出すのは、代表確認済みの一文だけ。
 * 出典: web/lib/site.ts の org.award（16行）と沿革（164行、confirmed: true）。
 * 表彰状・式の写真は、この表彰だと結び付く記載がないため付けない。
 *
 * 古い原稿には別の表彰がある。site.ts は「記載が食い違う、または未確認」としているので、ここには出さない。
 * - solutioncoop-app/components/home/OverviewSection.tsx: 令和8年5月 憲法記念日知事表彰、令和4年9月 大阪府知事表彰、令和元年9月 大阪府中小企業団体表彰
 * - index16.html: 令和元年9月 大阪府中小企業団体中央会、令和4年9月 大阪府知事表彰
 * - gino-jisshu.html: 令和4年（2022）大阪府知事表彰、大阪府中小企業団体中央会表彰（年の記載なし）
 */
export type AwardCard = {
  id: string;
  /** 表彰の名前。出典の表記のまま */
  name: string;
  /** 年。出典の表記のまま */
  year: string;
  /** 表彰者。表彰名に含まれるときだけ */
  presenter: string;
  /** 出典の文 */
  text: string;
};

export const awardCards: AwardCard[] = [
  {
    id: "reiwa8-governor",
    name: "大阪府知事表彰",
    year: "令和8年（2026年）",
    presenter: "大阪府知事",
    text: "大阪府知事表彰を受賞",
  },
];
