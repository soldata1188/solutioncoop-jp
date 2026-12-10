import type { ReactNode } from "react";
import Link from "next/link";
import { LogoTile } from "@/components/Wordmark";
import { org, fullAddress, sdgs, TEL_HREF, repoFacts, nav } from "@/lib/site";
import { Chunks } from "./KeepWords";

const textLink =
  "font-bold text-white underline-offset-4 hover:text-cta hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

function OutlineIcon({ children }: { children: ReactNode }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

function MapPinIcon() {
  return (
    <OutlineIcon>
      <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.2" />
    </OutlineIcon>
  );
}

function PhoneIcon() {
  return (
    <OutlineIcon>
      <path d="M8 3.5h2.6l1.3 3.3-2 1.1a12 12 0 0 0 5.2 5.2l1.1-2 3.3 1.3V16a2 2 0 0 1-2.2 2A14.5 14.5 0 0 1 6 6.7 2 2 0 0 1 8 3.5z" />
    </OutlineIcon>
  );
}

function PrinterIcon() {
  return (
    <OutlineIcon>
      <path d="M7 8V3.8h10V8" />
      <path d="M6 17h12v-6H6v6z" />
      <path d="M6 14H4.2A1.2 1.2 0 0 1 3 12.8v-2.6A1.2 1.2 0 0 1 4.2 9H6" />
      <path d="M18 14h1.8a1.2 1.2 0 0 0 1.2-1.2v-2.6A1.2 1.2 0 0 0 19.8 9H18" />
    </OutlineIcon>
  );
}

function ClockIcon() {
  return (
    <OutlineIcon>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4.5l2.8 1.8" />
    </OutlineIcon>
  );
}

function MailIcon() {
  return (
    <OutlineIcon>
      <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" />
      <path d="M4 7l8 6 8-6" />
    </OutlineIcon>
  );
}

export function Footer() {
  return (
    <footer className="bg-primary-dark text-white [&_a]:!text-left [&_address]:!text-left [&_li]:!text-left [&_p]:!text-left">
      <div className="mx-auto max-w-[1100px] px-4 py-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:gap-10">
          <div className="min-w-0 lg:w-[60%]">
            <p className="flex items-center gap-3 text-xl font-bold leading-tight text-white sm:text-2xl">
              <span className="inline-flex h-9 shrink-0 items-center rounded-md bg-white px-1.5 sm:h-10">
                <LogoTile alt={org.name} heightClass="h-7 sm:h-8" />
              </span>
              <span aria-hidden="true">{org.name}</span>
            </p>
            <div className="mt-3 flex flex-col gap-2 text-sm leading-5">
              <p className="flex items-start gap-3">
                <span className="mt-0.5">
                  <MapPinIcon />
                </span>
                <span>{fullAddress}</span>
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
                <p className="flex items-center gap-3">
                  <PhoneIcon />
                  <span>
                    TEL：
                    <a className={`-my-3 inline-flex min-h-11 items-center text-lg font-bold leading-none ${textLink}`} href={TEL_HREF}>
                      {org.tel}
                    </a>
                  </span>
                </p>
                <p className="flex items-center gap-3 font-normal">
                  <PrinterIcon />
                  <span>FAX：{org.fax}</span>
                </p>
              </div>
              <p className="flex items-start gap-3">
                <span className="mt-0.5">
                  <ClockIcon />
                </span>
                <span>受付時間：{repoFacts.hours}</span>
              </p>
              <p className="flex items-center gap-3">
                <MailIcon />
                <span>
                  メール：
                  <a className={`-my-3 inline-flex min-h-11 items-center font-bold leading-none ${textLink}`} href={`mailto:${org.email}`}>
                    {org.email}
                  </a>
                </span>
              </p>
            </div>
          </div>

          <nav aria-label="フッターメニュー" className="min-w-0 lg:w-[40%]">
            <ul className="grid grid-flow-col grid-cols-2 grid-rows-3 gap-x-6">
              {nav.filter((item) => item.href !== "/topics").map((item) => (
                <li key={item.href} className="min-w-0">
                  <Link href={item.href} prefetch={false} className={`-my-2 inline-flex min-h-11 items-center gap-1.5 text-sm leading-none ${textLink}`}>
                    <span aria-hidden="true">›</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            {nav.filter((item) => item.href === "/topics").map((item) => (
              <Link key={item.href} href={item.href} prefetch={false} className={`mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm leading-none ${textLink}`}>
                <span aria-hidden="true">›</span>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      <div className="border-t border-white/35">
        <div className="mx-auto max-w-[1100px] px-4 py-2.5">
          <p className="text-sm leading-5">
            <Chunks parts={sdgs.supportParts} />
          </p>
          <p className="mt-1 text-xs leading-none">
            © {org.name}
            <span aria-hidden="true" className="mx-1.5">
              ·
            </span>
            <Link href="/privacy" prefetch={false} className={`-my-3 inline-flex min-h-11 items-center text-xs font-medium leading-none ${textLink}`}>
              個人情報保護方針
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
