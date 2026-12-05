import { awardCards, type AwardCard } from "@/lib/awards";

function AwardPhoto({ item }: { item: AwardCard }) {
  if (!item.image) return null;
  return (
    <img
      src={item.image.src}
      alt={item.image.alt}
      width={item.image.width}
      height={item.image.height}
      loading="eager"
      decoding="async"
      className="h-full w-full object-cover"
      style={{ objectPosition: item.image.position ?? "center" }}
    />
  );
}

function AwardCopy({ item, heading }: { item: AwardCard; heading: "h3" | "p" }) {
  const Title = heading;
  return (
    <div className="flex flex-1 flex-col px-4 py-4 text-center">
      {item.label ? <p className="text-sm font-bold leading-snug text-primary-dark">{item.label}</p> : null}
      {item.title ? <Title className={`${item.label ? "mt-1" : ""} text-base font-bold leading-snug text-ink sm:text-lg`}>{item.title}</Title> : null}
      {item.caption ? <p className={`${item.title || item.label ? "mt-2" : ""} text-sm leading-relaxed text-muted`}>{item.caption}</p> : null}
    </div>
  );
}

/** 表彰状を主、式の写真を副にする。 */
export function AwardsBoard() {
  const [main, secondary] = awardCards;
  return (
    <div className="grid items-start gap-4 md:grid-cols-5">
      {main ? (
        <article className="flex h-full flex-col overflow-hidden rounded-site border border-line bg-white shadow-card md:col-span-3">
          <div className="aspect-[4/3]">
            <AwardPhoto item={main} />
          </div>
          <AwardCopy item={main} heading="h3" />
        </article>
      ) : null}
      {secondary ? (
        <article className="flex h-full flex-col overflow-hidden rounded-site border border-line bg-white shadow-card md:col-span-2">
          <div className="aspect-[4/3]">
            <AwardPhoto item={secondary} />
          </div>
          <AwardCopy item={secondary} heading="p" />
        </article>
      ) : null}
    </div>
  );
}
