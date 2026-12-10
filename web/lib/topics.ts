/**
 * 外国人材ニュース（/topics）の記事。
 * ホームの活動紹介とは別のデータです。
 *
 * 本文・見出し・出典の文言は承認原稿のままです。直さないでください。
 * publishedAt は掲載日の単一フィールドです。いまは公開前の仮の日付 2026-12-08 です。
 * 実際に公開する日が決まったら、この値だけをその日付（YYYY-MM-DD）に変えてください。
 * ページの表示は「掲載日」で、「予定」は付けません。出典の公表日は sourcePublished に原稿どおり入れます。
 *
 * 新しい記事の追加手順:
 * 1. 下の topicArticles に1件追加する。id は英小文字とハイフンのみで、既存と重複させない。
 *    掲載日が同じときは、先の原稿の並びを崩さず、新しい原稿はその後ろに足す。
 * 2. category は TOPIC_CATEGORIES のどれか一つ。
 * 3. publishedAt は掲載日（YYYY-MM-DD）。sourcePublished は出典の公表日の表記。
 * 4. title、lead、blocks、sources、note は原稿の文言をそのまま入れる。出典URLも原稿のまま。画像は置かない。
 * 5. 社長向けの短い文は web/lib/topics-ceo.json（配列）に原稿のまま置く。id は記事と同じ。
 *    各要素: id, title, summary, impact, action（文字列の配列。項目は分割せずそのまま出す）, sources[{name,url,date}]。
 *    date が null の出典に日付は足さない。本文・元の出典は変えない。画面の詳細本文は出さない。
 * 6. web で npm run build すると、/topics と /topics/<id>、サイトマップに載ります。
 */

import ceoItemsJson from "./topics-ceo.json";

export const TOPIC_SECTION = "外国人材ニュース";

export const TOPIC_CATEGORIES = ["育成就労", "特定技能", "技能実習", "法改正・行政", "業界動向"] as const;

/**
 * 関連サービスのリンク。実在する /about#business（事業内容）だけを使う。
 * 技能実習と特定技能の専用ページや専用アンカーは無い。
 * この節は技能実習と特定技能を現行の事業として書いており、育成就労を実施中のサービスとしては書いていない。
 */
const TOPIC_SERVICE_OVERVIEW = "/about#business";

export const topicServiceHref: Record<TopicCategory, string> = {
  技能実習: TOPIC_SERVICE_OVERVIEW,
  特定技能: TOPIC_SERVICE_OVERVIEW,
  育成就労: TOPIC_SERVICE_OVERVIEW,
  "法改正・行政": TOPIC_SERVICE_OVERVIEW,
  業界動向: TOPIC_SERVICE_OVERVIEW,
};

export type TopicCategory = (typeof TOPIC_CATEGORIES)[number];

export type TopicBlock =
  | { kind: "p"; text: string }
  | { kind: "h"; text: string }
  | { kind: "ul"; items: string[] };

export type TopicSource = { name: string; url: string };

/** 社長向けの短い枠。topics-ceo.json の1件。文言は原稿のまま。 */
export type TopicCeoSource = {
  name: string;
  url: string;
  date: string | null;
};

export type TopicCeo = {
  id: string;
  title: string;
  summary: string;
  impact: string;
  /** 対応の箇条書き。原稿の配列を1項目ずつ出す。文の途中では分けない。 */
  action: readonly string[];
  sources: TopicCeoSource[];
  /** 無い、null、空白だけのときは画面に出さない。 */
  comment?: string | null;
  /** 見出しの主語。無い、空白だけなら「実習実施者」。 */
  commentSubject?: string | null;
};

/** 組合からのひとこと。false のあいだは出さない。JSON と型はそのまま残す。 */
export const SHOW_TOPIC_COMMENT = false;

const DEFAULT_COMMENT_SUBJECT = "実習実施者";
const COMMENT_LABEL = /^【[^】]*】/;

function presentText(value: unknown): string | null {
  if (typeof value !== "string") return null;
  if (value.trim() === "") return null;
  return value;
}

/** 画面に出すひとこと。出さないときは null。本文は原稿のまま。 */
export function topicCommentView(ceo: Pick<TopicCeo, "comment" | "commentSubject">): { heading: string; text: string; label: string | null } | null {
  const text = presentText(ceo.comment);
  if (!text) return null;
  const subject = presentText(ceo.commentSubject) ?? DEFAULT_COMMENT_SUBJECT;
  const matched = text.match(COMMENT_LABEL);
  return {
    heading: `組合からのひとこと｜${subject}として確認すべき点`,
    text,
    label: matched ? matched[0] : null,
  };
}

export type TopicArticle = {
  id: string;
  title: string;
  category: TopicCategory;
  /** 掲載日。公開時に実際の日付へ差し替える単一フィールド（YYYY-MM-DD） */
  publishedAt: string;
  /** 出典の公表日。原稿の表記をそのまま表示する */
  sourcePublished: string;
  lead: string;
  blocks: TopicBlock[];
  sources: TopicSource[];
  note: string;
};

export const topicArticles: TopicArticle[] = [
  {
    id: "agriculture-operation-guidelines",
    title: "育成就労制度「農業分野」の運用要領が公表されました ― 直接雇用・派遣の両形態と、協議会加入などの基準を明示",
    category: "育成就労",
    publishedAt: "2026-12-10",
    sourcePublished: "2026年11月26日（外国人技能実習機構「お知らせ」掲載日。運用要領の制定履歴も令和8年11月26日公表）",
    lead: "外国人技能実習機構（OTIT）は2026年11月26日、育成就労制度の分野別運用要領のうち「農業分野」を公表しました。令和8年農林水産省告示第648号で定められた農業分野固有の基準について、留意事項を示したものです。直接雇用と労働者派遣の両形態、日本語能力の水準、転籍制限期間などが明記されています。",
    blocks: [
      {
        kind: "p",
        text: "今回公表された「特定の分野に係る育成就労制度運用要領 ―農業分野の基準について―」は、農業分野で育成就労外国人を受け入れる際の基準の詳細を示すものです。あわせて、農業分野参考様式第1号から第3号（直接雇用の形態に係る誓約書、労働者派遣の形態に係る誓約書［派遣元事業主等・派遣先］）も掲載されています。",
      },
      {
        kind: "p",
        text: "農業分野は、直接雇用のほか、労働者派遣の形態でも育成就労を行わせることができる分野とされています。協議会への加入や日本語能力水準など、計画認定の申請前後で確認すべき項目が多く、受入れを検討する事業者は早めに内容を確認しておくことが重要です。",
      },
      {
        kind: "h",
        text: "要点",
      },
      {
        kind: "ul",
        items: [
          "雇用形態：直接雇用のほか、労働者派遣の形態も可能です。派遣の場合は、派遣元事業主・派遣先のいずれも同一の業務区分内でのみ行います。派遣を行うには労働者派遣事業の許可が必要で、派遣元事業主の要件も定められています。",
          "雇用経験：直接雇用の場合、労働者を6か月以上継続して雇用した経験、またはこれに準ずる経験が必要です。",
          "分野別協議会：育成就労計画の認定申請の前に、農林水産省が設置する分野別協議会へ加入している必要があります。派遣の場合は、派遣元事業主と派遣先の双方が加入します。",
          "安全衛生の講義：入国後講習の労働安全衛生に関する科目は、農林水産研修所が実施する研修（指導者講習）を受講した者が講義を行うこととされています。",
          "日本語能力：就労の開始前に、JFT-Basic A1相当以上またはJLPT N5以上の合格、もしくは認定日本語教育機関の「就労のための課程」等での100時間以上の講習受講が求められます。育成就労の終了までに「日本語教育の参照枠」A2.2相当以上の水準が求められます。",
          "転籍制限期間：1年です。",
        ],
      },
      {
        kind: "h",
        text: "受入企業の皆さまへ",
      },
      {
        kind: "p",
        text: "農業分野での受入れを検討されている事業者の皆さまは、①協議会への加入手続（加入手続の詳細は農林水産省へのお問い合わせとされています）、②入国後講習で安全衛生を講義する人材の確保、③日本語要件の確認方法を、計画認定の申請前に整理しておくことをおすすめします。なお、当組合は、育成就労制度に向けて準備中です。",
      },
    ],
    sources: [
      {
        name: "外国人技能実習機構「【育成就労制度】分野別運用要領（農業分野）を公表しました」（2026年11月26日）",
        url: "https://www.otit.go.jp/news/cat2/d74638c78998725113ae1ae1a64412fa14c2da7b.html",
      },
      {
        name: "外国人技能実習機構「分野別運用方針・告示・運用要領等」（運用要領本文・参考様式の掲載ページ）",
        url: "https://www.otit.go.jp/employment_for_skill_development/category/",
      },
      {
        name: "出入国在留管理庁「育成就労制度」",
        url: "https://www.moj.go.jp/isa/applications/index_00005.html",
      },
    ],
    note: "※本記事は公表資料を要約したものです。詳細および最新の内容は、必ず出典をご確認ください。",
  },
  {
    id: "construction-operation-guidelines",
    title: "育成就労制度「建設分野」の運用要領が公表されました ― 建設業許可・CCUS登録・協議会加入などが要件に",
    category: "育成就労",
    publishedAt: "2026-12-10",
    sourcePublished: "2026年11月20日（外国人技能実習機構「お知らせ」掲載日。運用要領の制定履歴も令和8年11月20日公表）",
    lead: "外国人技能実習機構（OTIT）は2026年11月20日、育成就労制度の分野別運用要領のうち「建設分野」を公表しました。国土交通省告示に基づく基準の留意事項を示したもので、建設業許可、建設キャリアアップシステム（CCUS）への事業者登録、分野別協議会への加入、受入れ人数枠などが整理されています。",
    blocks: [
      {
        kind: "p",
        text: "「特定の分野に係る育成就労制度運用要領 ―建設分野の基準について―」は、法務省・厚生労働省・国土交通省の編により、令和8年11月に制定されました。建設分野で育成就労外国人を受け入れる事業者（育成就労実施者）が、計画認定の申請前後に満たすべき条件が具体的に示されています。",
      },
      {
        kind: "p",
        text: "特に、CCUSへの登録と分野別協議会への加入は、いずれも育成就労計画の認定申請の前に済ませておく必要があります。また、協議会への加入を示す書類には指定のものがあり、準備の際に注意が必要です。",
      },
      {
        kind: "h",
        text: "要点",
      },
      {
        kind: "ul",
        items: [
          "建設業許可：建設業法第3条第1項の許可を受けており、かつ過去5年間に建設業法に基づく監督処分（同法第29条第1項第5号による処分を除く）を受けていないことが必要です。",
          "CCUS：計画認定の申請前に、事業者としてCCUSに登録している必要があります。育成就労外国人についても、入国後原則3か月以内に登録する旨を誓約します。",
          "分野別協議会：計画認定の申請前に加入している必要があります。一般社団法人建設技能人材機構（JAC）の正会員である建設業者団体の会員、またはJACの賛助会員であれば、協議会に加入しているものとみなされ、加入届出は不要です（例外あり）。",
          "確認書類：協議会の構成員であることの確認には、国土交通省のホームページに掲載された構成員名簿の該当ページを印刷したものを提出します。JACのホームページの所属企業一覧や、JACの会員証明書の写しは確認書類として使用できません。",
          "入国後講習：労働安全衛生に関する講習を実施することとされています。",
          "受入れ人数枠（監理型育成就労の場合）：常勤職員が1〜9人の事業者は職員数と同数、10〜30人は9人が基本人数枠です。優良な育成就労実施者の場合、常勤職員6〜30人で18人とされています。なお、常勤職員には、外国にある事業所に所属する常勤の職員、技能実習生、育成就労外国人、1号特定技能外国人を含めることはできません。",
          "新様式：建設分野参考様式第1号（受入れに関する誓約書）および第2号（人数に関する申請者の概要書）が示されています。",
        ],
      },
      {
        kind: "h",
        text: "受入企業の皆さまへ",
      },
      {
        kind: "p",
        text: "建設分野での受入れを検討されている事業者の皆さまは、建設業許可の状況と過去5年間の監督処分の有無、CCUSの事業者登録、所属団体を通じたJAC所属の有無を、早めに確認しておくことが重要です。協議会の構成員名簿への掲載が必要となるため、手続の時期にもご留意ください。なお、当組合は、育成就労制度に向けて準備中です。",
      },
    ],
    sources: [
      {
        name: "出入国在留管理庁・外国人技能実習機構等「特定の分野に係る育成就労制度運用要領 ―建設分野の基準について―」（令和8年11月）",
        url: "https://www.moj.go.jp/isa/content/001474744.pdf",
      },
      {
        name: "外国人技能実習機構「【育成就労制度】分野別運用要領（建設分野）を公表しました」（2026年11月20日）",
        url: "https://www.otit.go.jp/news/cat2/b8b3a9d6c3fcd967c8dc26a5538b31599ee312b0.html",
      },
      {
        name: "外国人技能実習機構「分野別運用方針・告示・運用要領等」",
        url: "https://www.otit.go.jp/employment_for_skill_development/category/",
      },
    ],
    note: "※本記事は公表資料を要約したものです。詳細および最新の内容は、必ず出典をご確認ください。",
  },
  {
    id: "training-plan-fee-payment",
    title: "技能実習計画の認定申請手数料、払込方法が変更に ― 12月15日以降は「払込票発行入力フォーム」で払込票を取り寄せ",
    category: "技能実習",
    publishedAt: "2026-12-10",
    sourcePublished: "2026年12月8日（外国人技能実習機構「お知らせ」掲載日）",
    lead: "外国人技能実習機構（OTIT）は2026年12月8日、技能実習計画の認定申請手続（手数料等について）に関する案内を掲載しました。認定申請手数料の払込方法が変更となり、2026年12月15日以降は専用振込用紙が配布されなくなります。",
    blocks: [
      {
        kind: "p",
        text: "今回の変更は、技能実習計画の認定申請手数料の払込方法に関するものです。2026年12月15日以降は、専用振込用紙は配布されません。同日以降は、機構ホームページの「払込票発行入力フォーム」から払込票を取り寄せて払込みを行う方法となります。払込票発行入力フォームは、2026年12月15日に機構ホームページへ掲載される予定とされています。",
      },
      {
        kind: "p",
        text: "払込票払いの導入にあわせて、「認定申請手数料払込申告書」も改正されます。改正後の様式は、12月15日以降に、機構ホームページ「技能実習計画の認定申請」ページの「必要書類」欄に掲載される予定です。",
      },
      {
        kind: "h",
        text: "要点",
      },
      {
        kind: "ul",
        items: [
          "2026年12月15日以降、専用振込用紙は配布されません。",
          "払込みは、「払込票発行入力フォーム」から取り寄せた払込票で行います（フォームは12月15日に掲載予定）。",
          "従前の専用振込用紙が手元にある場合は、2027年3月31日までに使用してください。",
          "「認定申請手数料払込申告書」が改正されます。従前の専用振込用紙を使用する場合は、同申告書の「請求番号（17桁）」欄への記載は不要です。",
        ],
      },
      {
        kind: "h",
        text: "受入企業の皆さまへ",
      },
      {
        kind: "p",
        text: "技能実習計画の認定申請を予定している実習実施者の皆さまは、手元の専用振込用紙の有無を確認し、2027年3月31日の使用期限にご留意ください。12月15日以降に申請手数料を払い込む場合は、新しい様式の申告書を使用することになるため、機構ホームページの最新の掲載内容をご確認ください。",
      },
    ],
    sources: [
      {
        name: "外国人技能実習機構「技能実習計画の認定申請手続（手数料等について）に関するご案内の掲載について」（2026年12月8日）",
        url: "https://www.otit.go.jp/news/cat2/611292ac5cfef08c7114b4c629a9dfe45cab240f.html",
      },
      {
        name: "外国人技能実習機構「技能実習計画の認定申請」",
        url: "https://www.otit.go.jp/implementer/procedure/license/",
      },
    ],
    note: "※本記事は公表資料を要約したものです。詳細および最新の内容は、必ず出典をご確認ください。",
  },
  {
    id: "employment-terms-forms",
    title: "「雇用契約書及び雇用条件書」の参考様式が改正されました ― 待遇差の説明を求められる旨と窓口の記載を追加",
    category: "法改正・行政",
    publishedAt: "2026-12-10",
    sourcePublished: "2026年11月11日（外国人技能実習機構「お知らせ」掲載日）",
    lead: "外国人技能実習機構（OTIT）は2026年11月11日、技能実習制度の「雇用契約書及び雇用条件書」（参考様式第1-14号）と、育成就労制度の同書面（参考様式第1-2号）が改正されたと案内しました。2026年10月1日のパートタイム・有期雇用労働法施行規則の改正を受けたものです。",
    blocks: [
      {
        kind: "p",
        text: "改正の背景は、2026年10月1日に施行・適用された、パートタイム・有期雇用労働者の待遇改善に関する「同一労働同一賃金」関係の施行規則と告示の改正です。厚生労働省の案内によれば、この改正で、雇入れ時の労働条件明示事項に「法第14条第2項の規定による説明を求めることができる旨」が追加されました。",
      },
      {
        kind: "p",
        text: "これを受け、技能実習制度と育成就労制度の「雇用契約書及び雇用条件書」についても、様式が改正されています。",
      },
      {
        kind: "h",
        text: "要点",
      },
      {
        kind: "ul",
        items: [
          "対象様式：技能実習制度の参考様式第1-14号、育成就労制度の参考様式第1-2号です。",
          "改正内容：通常の労働者との間の待遇の相違等について説明を求めることができる旨と、その窓口を追記します。",
          "改正箇所：技能実習制度は参考様式第1-14号「2．雇用条件 Ⅹ．その他」の4つ目、育成就労制度は参考様式第1-2号「2．雇用条件 Ⅺ．その他」の4です。",
          "経過的な取扱い：改正前の様式で作成された、10月1日以降を雇用契約締結日とする書面で計画認定申請がされている場合は、書面の差替えや追加書類の提出などにより、上記の内容を労働条件として明示したことを確認するとされています。",
        ],
      },
      {
        kind: "h",
        text: "受入企業の皆さまへ",
      },
      {
        kind: "p",
        text: "10月1日以降に雇用契約を締結する場合は、改正後の様式を使用しているかをご確認ください。改正前の様式で契約書を作成済みの場合は、差替えや追加書類の提出を求められる可能性があります。改正後の様式は、機構ホームページの「技能実習計画の認定申請」「育成就労計画認定施行日前申請」の各ページに掲載されています。",
      },
    ],
    sources: [
      {
        name: "外国人技能実習機構「技能実習制度における「雇用契約書及び雇用条件書」（参考様式第1-14号）及び育成就労制度における「雇用契約書及び雇用条件書」（参考様式第1－2号）の改正について」（2026年11月11日）",
        url: "https://www.otit.go.jp/news/cat3/e084be01714d61c54a80f50070fda178998aa249.html",
      },
      {
        name: "厚生労働省「同一労働同一賃金特集ページ」（令和8年改正の案内を含む）",
        url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000144972.html",
      },
    ],
    note: "※本記事は公表資料を要約したものです。詳細および最新の内容は、必ず出典をご確認ください。",
  },
  {
    id: "field-policy-expert-meeting",
    title: "分野別運用方針の改正に向けた有識者会議、「主な御意見と対応等」を公表 ― 受入れ見込数の充足状況は原則毎月更新へ",
    category: "業界動向",
    publishedAt: "2026-12-10",
    sourcePublished: "2026年11月24日（出入国在留管理庁「更新情報」掲載日。資料の注記も令和8年11月24日公表）",
    lead: "出入国在留管理庁は2026年11月24日、「特定技能制度・育成就労制度の分野別運用方針に関する有識者会議の主な御意見と対応等」を公表しました。第14回から第16回までの会議の議論を踏まえたもので、各分野の受入れ見込数の充足状況を原則毎月更新することや、建設分野の関連業務としての除雪作業の扱いなどが示されています。",
    blocks: [
      {
        kind: "p",
        text: "この資料は、有識者会議の委員の意見と、それを踏まえて実施した措置や今後の対応を整理したものです。第16回会議は2026年11月13日に開催され、「専門家会議における検討結果について（報告）」と「特定技能制度及び育成就労制度の分野別運用方針の改正について」が議事とされました。議事要旨と議事録は、追って掲載される予定です。",
      },
      {
        kind: "p",
        text: "受入れ上限（受入れ見込数）の管理は、特定技能や育成就労で受入れを計画する企業の採用計画に直結するテーマです。",
      },
      {
        kind: "h",
        text: "要点",
      },
      {
        kind: "ul",
        items: [
          "受入れ見込数の充足状況：2026年7月3日以降、各分野の充足状況に係る資料を入管庁ホームページで公表しており、上限到達の予見可能性を高めるため、原則として毎月更新を行うこととしました。",
          "受入れ停止措置：停止・再開に係る措置は当該分野の状況を踏まえて個別に判断するため、一律の運用ルールは定めにくいとしています。受入れ見込数の超過が見込まれる場合は、制度所管省庁と分野所管省庁で協議を開始するとされています。",
          "次期の受入れ見込数：令和10年度に、令和11年度から向こう5年間の受入れ見込数を設定する予定です。算定方法については、令和9年度中に一定の結論を得ることを目指して検討するとしています。",
          "建設分野の関連業務：豪雪地域等の除雪作業は、受入企業が意向確認、事前教育、資格・免許の確認、労災関係保険の成立、指揮体制・単独作業の制限、夜間除雪作業時の配慮、本来業務への従事の確保、雇用の安定の確保などの取組を講じた上で従事させる場合に限り、関連業務としての従事を認めるものとして運用することとされています。具体的な内容は、分野別運用方針に大枠を記載した上で、要領別冊で示すとされています。",
        ],
      },
      {
        kind: "h",
        text: "受入企業の皆さまへ",
      },
      {
        kind: "p",
        text: "特定技能・育成就労の受入れを検討されている企業は、入管庁ホームページで公表される各分野の受入れ見込数の充足状況を、定期的に確認することが有益です。建設分野で除雪作業への従事を想定する場合は、今後示される要領別冊の内容をご確認ください。",
      },
    ],
    sources: [
      {
        name: "出入国在留管理庁「特定技能制度・育成就労制度の分野別運用方針に関する有識者会議の主な御意見と対応等」（PDF、令和8年11月24日公表）",
        url: "https://www.moj.go.jp/isa/content/001474933.pdf",
      },
      {
        name: "出入国在留管理庁「第16回特定技能制度及び育成就労制度の基本方針及び分野別運用方針に関する有識者会議」",
        url: "https://www.moj.go.jp/isa/03_00207.html",
      },
    ],
    note: "※本記事は公表資料を要約したものです。詳細および最新の内容は、必ず出典をご確認ください。",
  },
  {
    id: "specified-skill-food-service-review",
    title: "特定技能1号（外食業分野）の在留諸申請の審査状況を更新 ― 2026年4月13日以降に受理した認定証明書交付申請は原則不交付",
    category: "特定技能",
    publishedAt: "2026-12-10",
    sourcePublished: "2026年11月10日（出入国在留管理庁「更新情報」掲載日。ページの表記は「2026年11月10日掲載」）",
    lead: "出入国在留管理庁は2026年11月10日、特定技能1号（外食業分野）の在留諸申請の審査状況を更新しました。在留資格認定証明書の交付は、受付日が令和8年2月16日までの申請を順次行っている状況で、同年4月13日以降に受理した申請は原則として不交付とされています。",
    blocks: [
      {
        kind: "p",
        text: "外食業分野では、在留資格認定証明書の一時的な交付の停止措置が令和8年4月13日に開始されています。今回更新された審査状況は、申請の種類ごとの扱いを整理したものです。以下は2026年11月10日時点の内容です。",
      },
      {
        kind: "h",
        text: "要点",
      },
      {
        kind: "ul",
        items: [
          "在留資格認定証明書交付申請：在留資格変更許可申請を優先して処理しており、交付が可能な場合に受付日順で順次交付しています。現在は受付日が令和8年2月16日までの申請を交付中です。令和8年4月13日以降に受理した申請は、原則として不交付となります。",
          "申請中の件数（速報値・11月10日時点）：2月17日〜28日受理分が446件、3月受理分が1,806件、4月1日〜12日受理分が4,731件です。",
          "在留資格変更許可申請：技能実習（医療・福祉施設給食製造作業）からの変更と、外食業分野の特定活動（特定技能1号移行準備）からの変更は、受付日が令和8年10月31日までの申請について通常どおり審査終了次第許可しています。外食業分野内での転職（特定技能1号からの変更）は全ての申請が対象です。上記以外の在留資格からの変更は、受付日が令和8年4月12日までの申請が対象で、4月13日以降に受理した申請は原則不許可となります。",
          "在留期間更新許可申請：通常どおり審査終了次第許可しています。",
          "留意事項：技能実習生は、実習計画の修了後は就労できません。技能実習からの変更を希望する場合は、就労開始予定日の2か月以上前に在留資格変更許可申請を行うよう案内されています。交付・許可の状況については、入管庁などへ問い合わせても回答できないとされています。",
        ],
      },
      {
        kind: "h",
        text: "受入企業の皆さまへ",
      },
      {
        kind: "p",
        text: "外食業分野で特定技能外国人の受入れを予定している事業者の皆さまは、対象となる申請の受付日が出典ページの基準に当たるかを確認してください。状況は随時更新されるため、最新の内容は出典ページをご確認ください。",
      },
    ],
    sources: [
      {
        name: "出入国在留管理庁「特定技能1号（外食業分野）の在留諸申請の審査状況（2026年11月10日掲載）」",
        url: "https://www.moj.go.jp/isa/10_00259.html",
      },
      {
        name: "出入国在留管理庁「更新情報」",
        url: "https://www.moj.go.jp/isa/publications/newslist/index.html",
      },
    ],
    note: "※本記事は公表資料を要約したものです。詳細および最新の内容は、必ず出典をご確認ください。",
  },
  {
    id: "industrial-manufacturing-operation-guidelines",
    title: "育成就労「工業製品製造業分野」の運用要領を改正",
    category: "育成就労",
    publishedAt: "2026-12-10",
    sourcePublished: "2026年12月7日",
    lead: "育成就労制度の分野別運用要領（工業製品製造業分野）が改正されました。",
    blocks: [],
    sources: [
      {
        name: "外国人技能実習機構「【育成就労制度】分野別運用要領（工業製品製造業分野）を改正しました」（2026年12月7日）",
        url: "https://www.otit.go.jp/news/cat2/ff4abb9fd3db463495ad1b17d15d5a8eba43ee1d.html",
      },
      {
        name: "外国人技能実習機構「分野別運用方針・告示・運用要領等」",
        url: "https://www.otit.go.jp/employment_for_skill_development/category/",
      },
    ],
    note: "",
  },
  {
    id: "vietnam-moc-signing",
    title: "育成就労、日本とベトナムが協力覚書（MOC）に署名",
    category: "育成就労",
    publishedAt: "2026-12-10",
    sourcePublished: "2026年11月12日",
    lead: "法務省・外務省・厚生労働省・警察庁とベトナムが、2026年11月9日付けで覚書に署名しました。",
    blocks: [],
    sources: [
      {
        name: "外国人技能実習機構「【育成就労制度】「日本国法務省、外務省、厚生労働省、警察庁とベトナム社会主義共和国との間の育成就労制度に関する協力覚書（MOC）」の署名について」（2026年11月12日）",
        url: "https://www.otit.go.jp/news/cat2/4126d44e503ec615025ea3604a3aa4013fc76251.html",
      },
      {
        name: "厚生労働省「育成就労制度」（二国間の協力覚書（MOC）の掲載ページ）",
        url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000180648_00012.html",
      },
      {
        name: "出入国在留管理庁「育成就労に関する二国間の協力覚書」",
        url: "https://www.moj.go.jp/isa/applications/ssw/nyuukokukanri05_00002.html",
      },
    ],
    note: "",
  },
  {
    id: "minimum-wage-2026",
    title: "令和8年度の最低賃金、技能実習生にも適用",
    category: "技能実習",
    publishedAt: "2026-12-10",
    sourcePublished: "2026年11月4日",
    lead: "令和8年度の地域別最低賃金は、全国加重平均1,177円、大阪府は1,231円（令和8年10月1日発効）です。",
    blocks: [],
    sources: [
      {
        name: "外国人技能実習機構「令和８年度地域別最低賃金について（厚生労働省からのお知らせ）」（2026年11月4日）",
        url: "https://www.otit.go.jp/news/cat2/faa452c85e17f050cdc3b77256a067dd72d56f32.html",
      },
      {
        name: "厚生労働省「令和８年度地域別最低賃金全国一覧」",
        url: "https://www.mhlw.go.jp/content/11200000/001753404.pdf",
      },
      {
        name: "厚生労働省「最低賃金特設サイト」",
        url: "https://saiteichingin.mhlw.go.jp/",
      },
    ],
    note: "",
  },
  {
    id: "intra-company-transferee-2",
    title: "在留資格「企業内転勤２号」、令和9年4月に施行",
    category: "法改正・行政",
    publishedAt: "2026-12-10",
    sourcePublished: "2026年12月4日",
    lead: "外国の事業所の職員が、技能等の修得のため日本の事業所へ転勤する在留資格です。",
    blocks: [],
    sources: [
      {
        name: "出入国在留管理庁「在留資格「企業内転勤２号」※令和９年４月１日施行」（2026年12月4日掲載）",
        url: "https://www.moj.go.jp/isa/applications/status/intracompanytransfee_2.html",
      },
      {
        name: "出入国在留管理庁「更新情報」",
        url: "https://www.moj.go.jp/isa/publications/newslist/index.html",
      },
    ],
    note: "",
  },
  {
    id: "otit-to-esdo-reorganization",
    title: "技能実習機構、令和9年4月に育成就労機構へ",
    category: "法改正・行政",
    publishedAt: "2026-12-10",
    sourcePublished: "2026年11月19日",
    lead: "外国人技能実習機構は、令和9年4月から外国人育成就労機構（ESDO）に改組されます。",
    blocks: [],
    sources: [
      {
        name: "外国人技能実習機構「リーフレット「令和９年４月から外国人技能実習機構は外国人育成就労機構に生まれ変わります」の掲載について」（2026年11月19日）",
        url: "https://www.otit.go.jp/news/cat2/8932472600e12b77c3d490a74b75f5db550af9c3.html",
      },
    ],
    note: "",
  },
  {
    id: "ssw-category1-residents-aug2026",
    title: "特定技能1号の在留者数は438,128人（速報値・令和8年8月末時点）",
    category: "特定技能",
    publishedAt: "2026-12-10",
    sourcePublished: "2026年11月6日",
    lead: "出入国在留管理庁が、分野ごとの受入れ見込数や在留者数等を公表しています。",
    blocks: [],
    sources: [
      {
        name: "出入国在留管理庁「特定技能１号の受入れ見込数及び在留者数について（令和８年８月末時点・速報値）」（特定技能制度のページに2026年11月6日掲載）",
        url: "https://www.moj.go.jp/isa/content/001472175.pdf",
      },
      {
        name: "出入国在留管理庁「特定技能制度」",
        url: "https://www.moj.go.jp/isa/applications/ssw/index.html",
      },
    ],
    note: "",
  },
  {
    id: "ssw-category1-total-stay-period",
    title: "特定技能の通算在留期間、出入国在留管理庁が案内ページを更新（12月7日）",
    category: "特定技能",
    publishedAt: "2026-12-10",
    sourcePublished: "2026年12月7日",
    lead: "特定技能1号の通算在留期間は原則5年以内で、2号には上限がありません。",
    blocks: [],
    sources: [
      {
        name: "出入国在留管理庁「通算在留期間」（2026年12月7日更新）",
        url: "https://www.moj.go.jp/isa/10_00233.html",
      },
      {
        name: "出入国在留管理庁「特定技能制度」",
        url: "https://www.moj.go.jp/isa/applications/ssw/index.html",
      },
    ],
    note: "",
  },
];


export function topicById(id: string): TopicArticle | undefined {
  return topicArticles.find((item) => item.id === id);
}

export function topicDateLabel(iso: string): string {
  const [year, month, day] = iso.split("-");
  if (!year || !month || !day) return iso;
  return `${year}年${Number(month)}月${Number(day)}日`;
}

export function topicsByCategory(category: TopicCategory): TopicArticle[] {
  return topicArticles.filter((item) => item.category === category);
}

export function relatedTopics(article: TopicArticle, limit = 3): TopicArticle[] {
  const same = topicArticles.filter((item) => item.id !== article.id && item.category === article.category);
  const rest = topicArticles.filter((item) => item.id !== article.id && item.category !== article.category);
  return [...same, ...rest].slice(0, limit);
}

/** 原稿の並び。先の6本が先頭で、第2稿の7本はその後ろ。先頭がトップ記事 */
export function topicsInOrder(): TopicArticle[] {
  return topicArticles;
}

/** この欄で最も新しい掲載日。マストヘッドの日付に使う */
export function topicEditionDate(): string {
  return topicArticles.reduce((max, item) => (item.publishedAt > max ? item.publishedAt : max), topicArticles[0]?.publishedAt ?? "");
}

/**
 * NEW の基準。掲載日が、この欄で最も新しい掲載日から 7 日以内。
 * ビルド時刻ではなく掲載日同士で比べるので、静的書き出しでも結果が揺れない。
 */
export function topicIsNew(article: TopicArticle): boolean {
  const newest = Date.parse(topicEditionDate());
  const published = Date.parse(article.publishedAt);
  if (Number.isNaN(newest) || Number.isNaN(published)) return false;
  return newest - published <= 7 * 24 * 60 * 60 * 1000;
}

/** 出典欄の先頭にある機関名。原稿の出典名は変えない */
export function topicSourceOrg(article: TopicArticle): string {
  const name = article.sources[0]?.name ?? "";
  const head = name.split("「")[0]?.trim();
  return head || name;
}

/** 掲載日からの日数。日本時間の暦日で比べる。0日は「今日」 */
export function topicAgoLabel(iso: string, now = Date.now()): string {
  const published = Date.parse(`${iso}T00:00:00+09:00`);
  if (Number.isNaN(published)) return "";
  const day = (ms: number) => Math.floor((ms + 9 * 60 * 60 * 1000) / (24 * 60 * 60 * 1000));
  const days = day(now) - day(published);
  if (days <= 0) return "今日";
  return `${days}日前`;
}

export function topicCeo(id: string): TopicCeo | undefined {
  return (ceoItemsJson as TopicCeo[]).find((item) => item.id === id);
}

/** 画面の見出し。社長向けの title があるときはそれ。SEO の見出しは article.title のまま */
export function topicHeadline(article: TopicArticle): string {
  return topicCeo(article.id)?.title ?? article.title;
}
