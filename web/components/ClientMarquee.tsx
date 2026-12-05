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

function CompanyTile({ item }: { item: ClientCard }) {
  return (
    <li className="flex min-h-24 flex-col items-center justify-center rounded-site border border-line bg-white px-3 py-3 text-center">
      {item.logoSrc ? (
        <img
          src={item.logoSrc}
          alt=""
          width={item.logoWidth}
          height={item.logoHeight}
          loading="lazy"
          decoding="async"
          className="h-10 w-auto max-w-full object-contain"
        />
      ) : null}
      <p className="mt-2 text-xs font-medium leading-snug text-ink">{item.name}</p>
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
          className="mx-auto mb-3 h-24 w-24 md:h-[120px] md:w-[120px]"
        />
        <h2 id="clients-title" className="mx-auto max-w-[40rem] text-balance text-xl font-bold leading-relaxed text-ink [word-break:auto-phrase] md:text-2xl">
          <span className="inline-block">{markedPhrase(clientStripSubline.slice(0, clientStripSubline.indexOf("、") + 1))}</span>
          <span className="inline-block">{clientStripSubline.slice(clientStripSubline.indexOf("、") + 1)}</span>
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
