import { BrandMark, Button } from '@/components/ui';

export default function LandingPlaceholderPage() {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-iris px-4 py-16 text-parchment">
      <div className="mx-auto flex max-w-xl flex-col items-center text-center">
        <BrandMark variant="lockup" tone="gold" height={72} />

        <h1 className="mt-8 text-[40px] font-semibold leading-tight tracking-tight md:text-[56px]">
          Little objects with secrets.
        </h1>
        <p className="mt-4 max-w-md text-base text-parchment/80">
          The scroll-driven landing story and welcome film arrive in Pass 2. Meanwhile, all 12
          curiosities and route placeholders are ready to inspect in the store.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button href="/store" variant="brass">
            Enter the qurico store
          </Button>
          <Button
            href="/store/product/keyhole-locket-bracelet"
            variant="secondary"
            className="border-parchment/50 text-parchment hover:bg-parchment/10"
          >
            Preview Keyhole Bracelet
          </Button>
        </div>

        <p className="mt-10 font-mono text-xs uppercase tracking-[0.06em] text-parchment/60">
          Pass 1 • Foundation Placeholder • Demo site
        </p>
      </div>
    </main>
  );
}
