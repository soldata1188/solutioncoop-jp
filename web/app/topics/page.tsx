import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { TOPIC_CATEGORIES, TOPIC_SECTION, topicsByCategory, topicsNewestFirst } from "@/lib/topics";
import { TopicCategoryGrid, TopicHeadline, TopicKicker, TopicsMasthead, TopicsSidebar } from "@/components/TopicsPaper";

const description = "出入国在留管理庁、厚生労働省、外国人技能実習機構などが公表した育成就労・特定技能・技能実習のニュースを要約して掲載しています。";

export const metadata: Metadata = pageMeta("/topics", TOPIC_SECTION, description);

export default function TopicsPage() {
  const newest = topicsNewestFirst();
  const lead = newest[0];
  const side = newest.slice(1, 5);
  const groups = TOPIC_CATEGORIES.map((category) => ({ category, articles: topicsByCategory(category) }));

  return (
    <main className="bg-strip">
      <div className="mx-auto max-w-[1100px] px-4 py-6 sm:px-6 sm:py-8">
        <TopicsMasthead date={lead.publishedAt} />
        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start">
          <article className="border border-line bg-white p-4 sm:p-6">
            <TopicKicker article={lead} />
            <TopicHeadline article={lead} size="lead" />
            <p className="mt-4 text-[15px] leading-relaxed text-body">{lead.summary[0]}</p>
          </article>
          <TopicsSidebar articles={side} />
        </div>
        <TopicCategoryGrid groups={groups} />
      </div>
    </main>
  );
}
