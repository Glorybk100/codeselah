import Reveal from "@/components/motion/Reveal";

const STATS = [
  { n: "Since 2022", label: "FREELANCING" },
  { n: "Top Rated", label: "ON UPWORK" },
  { n: "5.0", label: "RATING, EVERY REVIEW FIVE STARS" },
  { n: "15+", label: "PROJECTS SHIPPED" },
];

export default function GloryBand() {
  return (
    <section className="px-5 pb-16 pt-[72px] text-ink md:px-10 md:pb-[110px] md:pt-[120px]">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-14">
        {/* Text */}
        <Reveal
          stagger={0.12}
          className="flex min-w-0 flex-[1_1_480px] flex-col gap-5 md:gap-6"
        >
          <h2 className="m-0 font-serif text-[36px] font-bold leading-none text-ink md:text-[88px]">
            Hi, I&apos;m Glory
          </h2>
          <p className="m-0 text-[19px] leading-[1.65]">
            I&apos;ve been freelancing since 2022, building web apps, AI
            features, calculators and websites for founders and agencies around
            the world. I&apos;m the developer who asks the extra question,
            sweats the small details, and keeps you in the loop.
          </p>
          <p className="m-0 font-serif text-[30px] italic text-plum">
            The best software feels effortless, but it takes effort.
          </p>
          <div className="grid grid-cols-2 gap-x-10 gap-y-8 pt-4 md:max-w-[560px] md:gap-x-16 md:gap-y-10">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col">
                <strong className="font-serif text-[40px] font-bold leading-[1.1] text-plum md:text-[44px]">
                  {s.n}
                </strong>
                <span className="mt-1 text-[13px] font-bold uppercase leading-[1.35] tracking-[.06em]">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Photo card */}
        <Reveal
          from="up"
          className="relative mx-auto flex-[0_1_300px] md:flex-[0_1_360px]"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-lilac-pale">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/about-card.webp"
              alt="Glory sitting, resting her chin on her hand and smiling"
              className="absolute left-[3%] top-[7%] block w-[115%]"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, #000 62%, transparent 88%)",
                maskImage: "linear-gradient(to bottom, #000 62%, transparent 88%)",
              }}
            />
          </div>
          <a
            href="/about"
            className="absolute bottom-6 right-1.5 inline-flex rotate-[-4deg] items-center gap-2.5 rounded-full border border-ink/[.08] bg-white py-2 pl-2 pr-[18px] text-ink shadow-[0_10px_28px_rgba(46,31,71,.14)] md:bottom-9 md:right-[-22px]"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-lilac text-sm font-medium text-ink md:h-[34px] md:w-[34px] md:text-[17px]"
            >
              ↗
            </span>
            <span className="font-serif text-[20px] font-semibold italic leading-none md:text-[24px]">
              get to know me
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
