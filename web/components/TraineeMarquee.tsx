import { traineePhotos, traineeStripHeading, type TraineePhoto } from "@/lib/trainees";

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

function Frame({ photo, decorative }: { photo: TraineePhoto; decorative?: boolean }) {
  if (photo.src) {
    return (
      <span className="flex size-[4.25rem] shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#d5d8dc] bg-[#e8eaed] sm:size-[5.5rem] md:size-24">
        <img
          src={photo.src}
          alt={decorative ? "" : photo.alt}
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
      className="flex size-[4.25rem] shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#d5d8dc] bg-[#e8eaed] text-gray-ref sm:size-[5.5rem] md:size-24"
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : photo.alt}
    >
      <PersonGlyph className="size-7 sm:size-9" />
    </span>
  );
}

function Slots({ photos, hidden }: { photos: readonly TraineePhoto[]; hidden?: boolean }) {
  return (
    <ul className={`trainee-marquee-list${hidden ? " trainee-marquee-clone" : ""}`} aria-hidden={hidden || undefined}>
      {photos.map((photo, index) => (
        <li key={index} className="shrink-0">
          <Frame photo={photo} decorative={hidden} />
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

/** ホームの実習生ポートレート。受入れ企業の帯の直後に置く。 */
export function TraineeMarquee() {
  return (
    <section aria-labelledby="trainees-title" className="overflow-x-hidden bg-white">
      <div className="mx-auto max-w-[932px] px-4 pt-14 text-center md:pt-[72px]">
        <TraineeHeadingIcon className="mx-auto mb-3 block h-24 w-24 text-primary md:h-[120px] md:w-[120px]" />
        <h2 id="trainees-title" className="mx-auto max-w-[40rem] text-balance text-xl font-bold leading-relaxed text-ink [word-break:auto-phrase] md:text-2xl">
          {headingLines(traineeStripHeading)}
        </h2>
      </div>
      <div className="trainee-marquee mt-8 pb-14 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary md:pb-[72px]" tabIndex={0}>
        <div className="trainee-track">
          {Array.from({ length: LOOP_COPIES }, (_, copy) => (
            <Slots key={copy} photos={traineePhotos} hidden={copy > 0} />
          ))}
          {Array.from({ length: LOOP_COPIES }, (_, copy) => (
            <Slots key={`clone-${copy}`} photos={traineePhotos} hidden />
          ))}
        </div>
      </div>
    </section>
  );
}
