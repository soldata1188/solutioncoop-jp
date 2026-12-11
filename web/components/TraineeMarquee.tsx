import { traineePhotos, traineeStripHeading, type TraineeSlot } from "@/lib/trainees";

/** 写真が無い枠の代替テキスト。見本であると分かる文言にする。 */
const samplePhotoAlt = "サンプルの実習生の写真";

/** 画像は実在の人物ではない。代替テキストに氏名は入れない。 */
const imageAlt = "実習生のイメージイラスト";

/** 1列が画面より狭いと、半分だけ動かすループの端が空く。1920px まで埋まるよう同じ列を繰り返す。 */
const LOOP_COPIES = 2;

/** 見出し上の線画。色は親の text-primary（ブランドの緑）。人物の写真ではない。 */
function TraineeHeadingIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="32" cy="15" r="6" />
      <path d="M19.5 42c1.5-8 6.4-12 12.5-12s11 4 12.5 12" />
      <circle cx="13" cy="22.5" r="4.25" />
      <path d="M5 45.5c1.1-5.6 4.2-8.4 8-8.4s6.9 2.8 8 8.4" />
      <circle cx="51" cy="22.5" r="4.25" />
      <path d="M43 45.5c1.1-5.6 4.2-8.4 8-8.4s6.9 2.8 8 8.4" />
    </svg>
  );
}

/** 写真が無い枠の中の線画。ブランド色は使わない。 */
function PersonGlyph({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="32" cy="22" r="9" />
      <path d="M14 52c2.4-10.2 8.6-15.2 18-15.2S47.6 41.8 50 52" />
    </svg>
  );
}

/** 敬称はデータに入れず、ここで付ける。年齢が無いときは歳を出さない。 */
function nameLine(slot: TraineeSlot) {
  const named = `${slot.name}さん`;
  return slot.age == null ? named : `${named}（${slot.age}歳）`;
}

function Frame({ slot, decorative }: { slot: TraineeSlot; decorative?: boolean }) {
  const frameClass =
    "mx-auto flex aspect-square size-[4.25rem] items-center justify-center overflow-hidden rounded-[14px] border border-[#d5d8dc] bg-[#e8eaed] sm:size-[5.5rem] md:size-24";

  if (slot.photo) {
    return (
      <span className={frameClass}>
        <img
          src={slot.photo}
          alt={decorative ? "" : imageAlt}
          width={96}
          height={96}
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
        />
      </span>
    );
  }

  return (
    <span
      className={`${frameClass} text-gray-ref`}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : samplePhotoAlt}
    >
      <PersonGlyph className="size-7 sm:size-9" />
    </span>
  );
}

function Caption({ slot }: { slot: TraineeSlot }) {
  return (
    <figcaption className="mt-2 w-full text-center break-words">
      <p className="text-[13px] font-semibold leading-snug text-ink sm:text-sm">{nameLine(slot)}</p>
      <p className="mt-0.5 text-[11px] leading-snug text-muted sm:text-xs">{slot.nationality}</p>
      <p className="text-[11px] leading-snug text-muted sm:text-xs">{slot.job}</p>
      <p className="text-[11px] leading-snug text-muted sm:text-xs">{slot.location}</p>
    </figcaption>
  );
}

function Slots({ photos, hidden }: { photos: readonly TraineeSlot[]; hidden?: boolean }) {
  return (
    <ul className={`trainee-marquee-list${hidden ? " trainee-marquee-clone" : ""}`} aria-hidden={hidden || undefined}>
      {photos.map((slot, index) => (
        <li key={index} className="w-[9.5rem] shrink-0 sm:w-[11rem]">
          <figure className="flex flex-col items-center">
            <Frame slot={slot} decorative={hidden} />
            <Caption slot={slot} />
          </figure>
        </li>
      ))}
    </ul>
  );
}

/** 指定した読点で2行に分けうる。文言は変えない。 */
function headingLines(text: string) {
  const at = text.indexOf("、");
  if (at < 0) return text;
  return (
    <>
      <span className="inline-block">{text.slice(0, at + 1)}</span>
      <span className="inline-block">{text.slice(at + 1)}</span>
    </>
  );
}

/** ホームの実習生ポートレート。受入れ事例の直後、選ばれ続ける理由の直前に置く。 */
export function TraineeMarquee() {
  return (
    <section aria-labelledby="trainees-title" className="overflow-x-hidden bg-white">
      <div className="mx-auto max-w-[932px] px-4 pt-14 text-center md:pt-[72px]">
        <TraineeHeadingIcon className="mx-auto mb-3 block h-24 w-24 text-primary md:h-[120px] md:w-[120px]" />
        <h2 id="trainees-title" className="mx-auto max-w-[40rem] text-balance text-xl font-bold leading-relaxed text-ink [word-break:auto-phrase] md:text-2xl">
          {headingLines(traineeStripHeading)}
        </h2>
      </div>
      <div className="trainee-marquee mt-8 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary" tabIndex={0}>
        <div className="trainee-track">
          {Array.from({ length: LOOP_COPIES }, (_, copy) => (
            <Slots key={copy} photos={traineePhotos} hidden={copy > 0} />
          ))}
          {Array.from({ length: LOOP_COPIES }, (_, copy) => (
            <Slots key={`clone-${copy}`} photos={traineePhotos} hidden />
          ))}
        </div>
      </div>
      <p className="px-4 pb-8 pt-3 text-center text-[11px] leading-snug text-muted sm:text-xs md:pb-6">※画像・氏名はイメージです</p>
    </section>
  );
}
