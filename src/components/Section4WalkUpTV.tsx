/*
 * Section 4: Walk-Up Songs + TV Display. Copy from
 * marketing-site-copy.md. Real screenshots and clips arrive in slice C.7.
 */

export default function Section4WalkUpTV() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-14">
      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-text sm:text-4xl">
          Make an entrance
        </h2>
        <div className="flex max-w-3xl flex-col gap-4 text-lg leading-normal text-muted">
          <p>
            Every manager gets a walk-up song, generated fresh for them. New
            every time. Nobody&rsquo;s playing a track the whole room&rsquo;s
            heard a hundred times.
          </p>
          <p>
            The TV Display puts the clock, the board, and the pick on one
            screen. Built for a room, not a laptop.
          </p>
        </div>
      </div>
    </section>
  );
}
