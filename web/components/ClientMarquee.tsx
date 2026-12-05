import { clientStripSubline, visibleClientCompanies, type ClientCard } from "@/lib/clients";

const companies = visibleClientCompanies();

const MARKED = "優良企業の皆さま";

/** 指定した一節だけ下半分を薄い黄にする。文言は変えない。 */
function markedPhrase(text: string) {
  const at = text.indexOf(MARKED);
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <span className="phrase-marker whitespace-nowrap">{MARKED}</span>
      {text.slice(at + MARKED.length)}
    </>
  );
}

/** 「として」の途中で改行しない。文字は足さない。 */
function partnerLine(text: string) {
  const glue = "パートナーとして";
  const at = text.indexOf(glue);
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <span className="whitespace-nowrap">{glue}</span>
      {text.slice(at + glue.length)}
    </>
  );
}

function CompanyTile({ item }: { item: ClientCard }) {
  return (
    <li className="flex h-[72px] items-center justify-center rounded-site border border-line bg-white px-2">
      {item.logoSrc ? (
        <img
          src={item.logoSrc}
          alt={item.name}
          width={item.logoWidth}
          height={item.logoHeight}
          loading="lazy"
          decoding="async"
          className="h-10 w-auto max-w-[120px] object-contain"
        />
      ) : (
        <p className="truncate text-xs font-medium leading-snug text-ink">{item.name}</p>
      )}
    </li>
  );
}

/** ホームの受入れ企業名。実習生ブロックの直前に置く。 */
export function ClientMarquee() {
  return (
    <section aria-labelledby="clients-title" className="bg-white">
      <div className="mx-auto max-w-[932px] px-4 pt-14 text-center md:pt-[72px]">
        <img
          src="/images/partner-icon.svg"
          alt=""
          width={120}
          height={120}
          aria-hidden="true"
          loading="lazy"
          className="mx-auto mb-3 h-24 w-24 md:h-[120px] md:w-[120px]"
        />
        <h2 id="clients-title" className="mx-auto max-w-[40rem] text-xl font-bold leading-relaxed text-ink [word-break:auto-phrase] md:text-2xl">
          <span className="block">{markedPhrase(clientStripSubline.slice(0, clientStripSubline.indexOf("、") + 1))}</span>
          <span className="block text-balance">{partnerLine(clientStripSubline.slice(clientStripSubline.indexOf("、") + 1))}</span>
        </h2>
      </div>
      <ul className="mx-auto mt-8 grid max-w-[932px] grid-cols-2 gap-3 px-4 pb-14 sm:grid-cols-3 md:grid-cols-4 md:pb-[72px]">
        {companies.map((item) => (
          <CompanyTile key={item.name} item={item} />
        ))}
      </ul>
    </section>
  );
}
