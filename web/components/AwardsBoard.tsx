import { awardCards, type AwardCard } from "@/lib/awards";

function AwardFace({ item }: { item: AwardCard }) {
  if (!item.image) {
    return (
      <div className="flex h-full flex-col items-center justify-center bg-primary-dark px-5 py-8 text-center text-white">
        <p className="text-xl font-black leading-snug sm:text-2xl">{item.title}</p>
      </div>
    );
  }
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

/** 3枚を並べる。768px では2列にすると1枚余るので1列。1024px 以上で横並び。 */
export function AwardsBoard() {
  return (
    <ul aria-label="表彰・受賞実績" className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      {awardCards.map((item) => (
        <li key={item.id}>
          <article className="flex h-full flex-col overflow-hidden rounded-site border border-line bg-white shadow-card">
            <div className="aspect-[4/3]">
              <AwardFace item={item} />
            </div>
            <div className="flex flex-1 flex-col px-4 py-4 text-center">
              <h3 className="text-base font-bold leading-snug text-ink sm:text-lg">{item.title}</h3>
              {item.caption ? <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{item.caption}</p> : null}
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
