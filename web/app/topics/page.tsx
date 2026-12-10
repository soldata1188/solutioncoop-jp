import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { TOPIC_SECTION, topicArticles, topicEditionDate } from "@/lib/topics";
import { TopicCategoryNav, TopicIndexList, TopicsMasthead } from "@/components/TopicsPaper";

const description = "出入国在留管理庁、厚生労働省、外国人技能実習機構などが公表した育成就労・特定技能・技能実習のニュースを要約して掲載しています。";

export const metadata: Metadata = (() => {
  const meta = pageMeta("/topics", TOPIC_SECTION, description);
  const { images: _openGraphImages, ...openGraph } = meta.openGraph ?? {};
  const { images: _twitterImages, ...twitter } = meta.twitter ?? {};
  return { ...meta, openGraph, twitter };
})();

export default function TopicsPage() {
  return (
    <main id="top" className="topics-page bg-white">
      <div className="mx-auto max-w-[1120px] px-6 text-left sm:px-8">
        <TopicsMasthead date={topicEditionDate()} />
        <TopicCategoryNav />
        <div className="bg-white">
          <h2 className="sr-only">トップニュース</h2>
          <TopicIndexList articles={topicArticles} />
        </div>
      </div>
    </main>
  );
}
