import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="px-5 pt-5 md:px-10 md:pt-7">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-6 pb-20 pt-10 text-center">
        {/* The 404 is now the small floating line, styled like the italic
            "full-stack" on the home hero — big, but smaller than the main
            line, which carries the message. */}
        <span className="anim-float font-serif text-[38px] italic leading-none text-plum md:text-[72px]">
          404
        </span>
        <h1 className="m-0 max-w-[14ch] font-serif text-[52px] font-bold leading-[.95] text-ink md:max-w-none md:text-[104px]">
          Houston, we have a problem.
        </h1>
        <p className="m-0 text-[18px] leading-[1.65] text-muted">
          The page you&apos;re looking for isn&apos;t here. Let&apos;s get you back.
        </p>
        <Button href="/" variant="primary">
          Go home →
        </Button>
      </div>
    </main>
  );
}
