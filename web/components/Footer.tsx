import Link from "next/link";
import { LogoTile } from "@/components/Wordmark";
import { org, fullAddress, sdgs, TEL_HREF, repoFacts } from "@/lib/site";
import { Chunks, Phrases } from "./KeepWords";

/** 各列3件。href は公開ページか、ホーム／組合概要にある id だけ。 */
const footerColumns = [
  {
    heading: "組合のご案内",
    links: [
      { href: "/about", label: "組合概要" },
      { href: "/about#disclosure", label: "情報公開" },
      { href: "/privacy", label: "個人情報保護方針" },
    ],
  },
  {
    heading: "組合の取り組み",
    links: [
      { href: "/#cases", label: "受入れ事例" },
      { href: "/#awards", label: "表彰・受賞実績" },
      { href: "/#news", label: "活動情報" },
    ],
  },
  {
    heading: "ご相談",
    links: [
      { href: "/#for-workers", label: "相談窓口" },
      { href: "/#reasons", label: "選ばれる理由" },
      { href: "/#contact", label: "お問い合わせ" },
    ],
  },
];

const textLink = "font-bold text-white underline-offset-4 hover:text-cta hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export function Footer() {
  return (
    <footer className="bg-[#17663A] text-white">
      <div className="mx-auto grid max-w-[1100px] gap-8 px-4 py-8 lg:grid-cols-[minmax(16rem,1.15fr)_repeat(3,minmax(0,1fr))] lg:items-start lg:gap-8">
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <p className="inline-flex max-w-full flex-wrap items-center justify-center gap-2.5 text-[15px] font-bold text-white md:justify-start">
              <span className="inline-flex items-center bg-white p-1">
                <LogoTile alt="ソリューション協同組合" heightClass="h-[22px]" />
              </span>
              <span aria-hidden="true">{org.name}</span>
            </p>
          <address className="mt-3 not-italic text-sm leading-6 text-white">
            {fullAddress}
            <br />
            TEL：<a className={`inline-flex min-h-11 items-center md:min-h-0 ${textLink}`} href={TEL_HREF}>{org.tel}</a>
            <br />
            受付時間：{repoFacts.hours}
            <br />
            FAX：{org.fax}
            <br />
            メール：<a className={`inline-flex min-h-11 items-center md:min-h-0 ${textLink}`} href={`mailto:${org.email}`}>{org.email}</a>
          </address>
        </div>

        {footerColumns.map((column) => (
          <nav key={column.heading} aria-label={column.heading} className="text-center lg:text-left">
            <p className="text-sm font-bold text-white">{column.heading}</p>
            <ul className="mt-2">
              {column.links.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} prefetch={false} className={`flex min-h-11 items-center justify-center px-1 py-1 text-sm lg:min-h-9 lg:justify-start lg:px-0 ${textLink}`}>
                    <Phrases text={item.label} />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-white/35 px-4 py-3 text-center text-sm leading-5 text-white">
        <p>
          <Chunks parts={sdgs.supportParts} />
        </p>
        <p className="mt-1">© {org.name}</p>
      </div>
    </footer>
  );
}
