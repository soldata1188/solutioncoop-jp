import Link from "next/link";
import { LogoTile } from "@/components/Wordmark";
import { org, fullAddress, sdgs, TEL_HREF, repoFacts, nav } from "@/lib/site";
import { Chunks } from "./KeepWords";

const textLink = "font-bold text-white underline-offset-4 hover:text-cta hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="mx-auto max-w-[1100px] px-4 py-8">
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

        <nav aria-label="フッターメニュー" className="mt-6">
          <ul className="grid grid-cols-3 gap-x-1 lg:flex lg:items-center lg:justify-evenly lg:gap-x-4">
            {nav.map((item) => (
              <li key={item.href} className="min-w-0">
                <Link href={item.href} prefetch={false} className={`flex min-h-11 items-center justify-center whitespace-nowrap px-0.5 text-[13px] lg:px-2 lg:text-sm ${textLink}`}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/35 px-4 py-3 text-center text-sm leading-5 text-white">
        <p>
          <Chunks parts={sdgs.supportParts} />
        </p>
        <p className="mt-1">
          © {org.name}
          <span aria-hidden="true" className="mx-1.5">·</span>
          <Link href="/privacy" prefetch={false} className={`inline-flex min-h-11 items-center text-xs font-medium ${textLink}`}>
            個人情報保護方針
          </Link>
        </p>
      </div>
    </footer>
  );
}
