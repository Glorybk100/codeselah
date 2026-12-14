import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import Avatar from "@/components/ui/Avatar";

export const metadata: Metadata = {
  title: "Say hello · Glory",
  description: "Tell me about your project, I reply within a day.",
};

// Short lines from the home page testimonials (real client quotes).
const CHIPS = [
  { name: "James Greene", q: "The only one who got up and running without help", who: "James Greene · JustGains" },
  { name: "Philippe Tinawi", q: "Exceeded expectations", who: "Philippe Tinawi · Real Estate Simulator" },
  { name: "Steve Ferris", q: "Very responsive, quick to resolve feedback", who: "Steve Ferris · Backlight" },
  { name: "Davide Petruzzi", q: "I 100% recommend her", who: "Davide Petruzzi · OrygoAI" },
  { name: "Lucy Heskins", q: "A pleasure to work with", who: "Lucy Heskins · Oh Blimey" },
  { name: "Arthur Dick", q: "Paying close attention to so many details", who: "Arthur Dick · Ad Studio One" },
];

function Chip({ name, q, who }: { name: string; q: string; who: string }) {
  return (
    <span className="inline-flex flex-none items-center gap-3.5 rounded-full bg-white py-3.5 pl-3.5 pr-[26px] text-base shadow-[0_10px_30px_rgba(46,31,71,.06)]">
      <Avatar name={name} size={40} className="text-lg" />
      <span className="flex flex-col">
        <i className="font-serif text-[22px]">“{q}”</i>
        <small className="text-[13px] text-muted">{who}</small>
      </span>
    </span>
  );
}

export default function ContactPage() {
  return (
    <main>
      {/* Header + form */}
      <section className="px-5 pb-[60px] pt-5 md:px-10 md:pb-[88px] md:pt-7">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-8">
          <div className="flex flex-col items-center gap-3.5 text-center">
            <span className="inline-flex items-center gap-2 text-sm font-medium">
              <i className="anim-pulse inline-block h-[9px] w-[9px] rounded-full bg-[#7FCB9E]" />
              Available for new projects
            </span>
            <h1 className="m-0 font-serif text-[64px] font-bold leading-[.9] text-ink md:text-[150px]">
              Say hello
            </h1>
            <p className="m-0 max-w-[520px] text-[18px] leading-[1.65] text-muted">
              Tell me about your project, I reply within a day.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>

      {/* Testimonial strip */}
      {/* Full-bleed: the band sits outside the 1200px container so the
          gradient runs edge to edge at any width. */}
      <section className="overflow-hidden pb-[60px] md:pb-[88px]">
        <div className="w-full">
          <div
            className="overflow-hidden py-12 md:py-[72px]"
            style={{
              backgroundImage:
                "linear-gradient(100deg,rgba(238,230,255,.85),rgba(255,249,242,.7) 50%,rgba(255,227,236,.75))",
            }}
          >
            <div className="mx-auto max-w-[1200px] px-5 pb-8 md:px-10 md:pb-10">
              <h2 className="m-0 font-serif text-[44px] font-bold leading-[1.02] md:text-[72px]">
                Clients say <span className="italic text-plum">nice things</span>
              </h2>
            </div>
            <div className="flex flex-col gap-5">
              <div className="flex w-max gap-5 marquee-l">
                {[...CHIPS, ...CHIPS].map((c, i) => (
                  <Chip key={i} {...c} />
                ))}
              </div>
              <div className="flex w-max gap-5 marquee-r">
                {[...CHIPS.slice().reverse(), ...CHIPS.slice().reverse()].map((c, i) => (
                  <Chip key={i} {...c} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
