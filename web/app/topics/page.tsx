import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { TOPIC_SECTION, topicArticles, topicEditionDate, type TopicArticle } from "@/lib/topics";
import { TopicAgoScript, TopicCluster, TopicsLatest, TopicsMasthead, TopicsSourceBox, TopicTabs } from "@/components/TopicsPaper";

const description = "出入国在留管理庁、厚生労働省、外国人技能実習機構などが公表した育成就労・特定技能・技能実習のニュースを要約して掲載しています。";

export const metadata: Metadata = pageMeta("/topics", TOPIC_SECTION, description);

function clusters(articles: TopicArticle[]): { lead: TopicArticle; related: TopicArticle[] }[] {
  const groups: { lead: TopicArticle; related: TopicArticle[] }[] = [];
  for (let index = 0; index < articles.length; index += 3) {
    const lead = articles[index];
    if (!lead) break;
    groups.push({ lead, related: articles.slice(index + 1, index + 3) });
  }
  return groups;
}

export default function TopicsPage() {
  const groups = clusters(topicArticles);

  return (
    <main id="top" className="topics-page bg-strip">
      <div className="mx-auto max-w-[1120px] text-left">
        <TopicsMasthead date={topicEditionDate()} />
        <TopicTabs />
        <div className="grid items-start gap-4 px-4 py-5 sm:px-6 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div>
            <h2 className="mb-4 text-[18px] font-bold leading-snug text-ink">トップニュース</h2>
            <div className="grid gap-4">
              {groups.map((group, index) => (
                <TopicCluster key={group.lead.id} lead={group.lead} related={group.related} priority={index === 0} />
              ))}
            </div>
          </div>
          <aside className="grid gap-4 lg:sticky lg:top-32">
            <TopicsLatest articles={topicArticles} />
            <TopicsSourceBox />
          </aside>
        </div>
      </div>
      <TopicAgoScript />
    </main>
  );
}
