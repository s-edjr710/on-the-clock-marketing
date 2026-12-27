import ComingSoon from "@/components/ComingSoon";

/*
 * Hero section: copy from marketing-site-copy.md "Hero" block. A muted,
 * looping video background is planned (Entry 209); it arrives with the
 * real captures in slice C.7.
 */

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Plain dark background until the real clip exists (slice C.7). */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-text" />

      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 pt-28 pb-12 sm:pt-36 sm:pb-16">
        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
          Draft night, without the day job.
        </h1>
        <p className="max-w-2xl text-lg leading-normal text-white/80">
          Twenty years commissioning a fantasy league taught us something. Most
          people running the draft never really get to enjoy it. Some get used
          to it. We think there&rsquo;s a better way.
        </p>
        <ComingSoon onDark />
      </div>
    </section>
  );
}
