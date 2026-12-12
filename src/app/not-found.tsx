import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="px-5 pt-5 md:px-10 md:pt-7">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-6 pb-20 pt-10 text-center">
        <div className="anim-float font-serif text-[150px] font-bold leading-[.8] text-plum md:text-[340px]">
          404
        </div>
        <p className="m-0 font-serif text-[44px] italic">Houston, we have a problem.</p>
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
