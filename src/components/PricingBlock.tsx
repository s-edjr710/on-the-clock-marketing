import ComingSoon from "@/components/ComingSoon";

/*
 * Pricing block: copy from marketing-site-copy.md. Placed after the
 * feature sections, per Entry 212's locked placement rule, never in the
 * hero. No Buy button until sales open (see ComingSoon).
 */

export default function PricingBlock() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-6 py-14">
      <div className="flex flex-col items-center gap-4 rounded-md border border-muted/20 bg-white px-8 py-12 text-center">
        <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-text sm:text-4xl">
          One price. One draft. No subscription.
        </h2>
        <p className="max-w-2xl text-lg leading-normal text-muted">
          $49.95 per league, per draft event. Pay once. Run your draft. Keep
          it for the season.
        </p>
        <p className="text-sm text-muted">All sales are final.</p>
        <ComingSoon />
      </div>
    </section>
  );
}
