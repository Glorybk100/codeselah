import PageHeader from "@/components/PageHeader";
import Button from "@/components/ui/Button";
import Pill from "@/components/ui/Pill";

// Temporary preview of the shared pieces (step 2). Remove once pages exist.
export default function Preview() {
  return (
    <main className="mx-auto max-w-[1200px] px-5 py-16 md:px-10">
      <PageHeader
        eyebrow="Shared pieces"
        title="Headers, buttons & pills"
        intro="A quick preview of the reusable bits before the real pages get built."
      />

      <section className="mt-20 flex flex-col gap-10">
        <div className="flex flex-col gap-4">
          <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">
            Buttons
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <Button href="/contact" variant="primary">
              Start a project →
            </Button>
            <Button href="/work" variant="ghost">
              See all work →
            </Button>
            <Button href="#" variant="link">
              Read the case study →
            </Button>
          </div>
          <div className="mt-2 flex w-fit flex-wrap items-center gap-4 rounded-[36px] bg-ink p-8">
            <Button href="#" variant="onDark">
              hello@codeselah.com
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">
            Pills
          </span>
          <div className="flex flex-wrap gap-2">
            <Pill>Next.js</Pill>
            <Pill>React</Pill>
            <Pill>TypeScript</Pill>
            <Pill soft>Active / soft</Pill>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">
            Centred header (Contact / 404 / blog post)
          </span>
          <PageHeader
            centered
            title="Say hello"
            intro="Tell me about your project, I reply within a day."
          />
        </div>
      </section>
    </main>
  );
}
