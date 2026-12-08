import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { TOPIC_SECTION, topicArticles, topicEditionDate } from "@/lib/topics";
import {
  TopicCategorySections,
  TopicHero,
  TopicList,
  TopicMediumCard,
  TopicsMasthead,
  TopicsRankList,
  TopicsSourceBox,
  TopicTabs,
} from "@/components/TopicsPaper";

const description = "出入国在留管理庁、厚生労働省、外国人技能実習機構などが公表した育成就労・特定技能・技能実習のニュースを要約して掲載しています。";

export const metadata: Metadata = pageMeta("/topics", TOPIC_SECTION, description);

export default function TopicsPage() {
  const lead = topicArticles[0];
  const mediumA = topicArticles[1];
  const mediumB = topicArticles[2];
  const rest = topicArticles.slice(3);
  if (!lead || !mediumA || !mediumB) return null;

  return (
    <main className="bg-strip">
      <div className="mx-auto max-w-[1120px]">
        <TopicsMasthead date={topicEditionDate()} />
        <TopicTabs />
        <div className="grid gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
          <div className="space-y-6">
            <TopicHero article={lead} />
            <div className="grid gap-4 sm:grid-cols-2">
              <TopicMediumCard article={mediumA} />
              <TopicMediumCard article={mediumB} />
            </div>
            <TopicList articles={rest} />
            <TopicCategorySections />
          </div>
          <aside className="space-y-4 lg:sticky lg:top-20">
            <TopicsRankList articles={topicArticles} />
            <TopicsSourceBox />
          </aside>
        </div>
      </div>
    </main>
  );
}
