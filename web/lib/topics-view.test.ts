import assert from "node:assert/strict";
import test from "node:test";
import { foldTopicText, topicBodyBlocks, topicSourceViews } from "./topics-view.ts";

test("body keeps paragraph and list order", () => {
  const blocks = topicBodyBlocks([
    "第一段落",
    { list: ["項目A", "項目B"] },
    "第三段落",
  ]);
  assert.deepEqual(blocks, ["第一段落", { list: ["項目A", "項目B"] }, "第三段落"]);
});

test("a source date already written in the name is not repeated, and the URL is not a label", () => {
  const name = "外国人技能実習機構「令和８年度地域別最低賃金について（厚生労働省からのお知らせ）」（2026年11月4日）";
  const url = "https://www.otit.go.jp/news/cat2/faa452c85e17f050cdc3b77256a067dd72d56f32.html";
  const [view] = topicSourceViews([{ name, url, date: "2026年11月4日" }], { fallbackTitle: "令和8年度の最低賃金、技能実習生にも適用" });
  assert.equal(view.label, name);
  assert.equal(view.url, url);
  assert.equal(view.date, null);
  assert.equal(view.label.includes(url), false);
});

test("a date is shown once when the name does not already contain it", () => {
  const [view] = topicSourceViews(
    [{ name: "厚生労働省「最低賃金特設サイト」", url: "https://saiteichingin.mhlw.go.jp/", date: "2026年11月4日" }],
    { fallbackTitle: "見出し" },
  );
  assert.equal(view.date, "2026年11月4日");
});

test("fullwidth digits in the name still count as the same date", () => {
  const [view] = topicSourceViews(
    [{ name: "案内（２０２６年１１月４日）", url: "https://www.mhlw.go.jp/example", date: "2026年11月4日" }],
    { fallbackTitle: "見出し" },
  );
  assert.equal(view.date, null);
  assert.equal(foldTopicText("２０２６"), "2026");
});

test("a missing name uses one publisher already in the data, or the title when publishers disagree", () => {
  const known = [
    { name: "外国人技能実習機構「お知らせ」", url: "https://www.otit.go.jp/news/a" },
    { name: "出入国在留管理庁「ページA」", url: "https://www.moj.go.jp/isa/a" },
    { name: "出入国在留管理庁・外国人技能実習機構等「ページB」", url: "https://www.moj.go.jp/isa/b" },
  ];
  const [otit] = topicSourceViews([{ name: "", url: "https://www.otit.go.jp/news/b" }], { fallbackTitle: "既存の見出し", known });
  assert.equal(otit.label, "外国人技能実習機構");
  const [moj] = topicSourceViews([{ url: "https://www.moj.go.jp/isa/c" }], { fallbackTitle: "既存の見出し", known });
  assert.equal(moj.label, "既存の見出し");
  const [unknown] = topicSourceViews([{ url: "https://example.com/doc" }], { fallbackTitle: "既存の見出し", known });
  assert.equal(unknown.label, "既存の見出し");
});
