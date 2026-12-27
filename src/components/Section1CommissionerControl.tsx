/*
 * Section 1: Commissioner Control. Copy from marketing-site-copy.md.
 * Real screenshots arrive in slice C.7.
 */

export default function Section1CommissionerControl() {
  return (
    <section id="how-it-works" className="mx-auto max-w-6xl px-6 py-14">
      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-text sm:text-4xl">
          You&rsquo;ve done this before
        </h2>
        <div className="flex flex-col gap-4 text-lg leading-normal text-muted">
          <p>
            Ten seconds left. You&rsquo;re shouting the countdown, typing the
            pick, and checking your notes at the same time. Someone&rsquo;s
            connection drops. Someone already took the guy you wanted.
            You&rsquo;re the only one who remembers any of this, because
            you&rsquo;re the one tracking the whole board.
          </p>
          <p>Everyone else is drafting. You&rsquo;re working.</p>
          <p>
            On The Clock runs the clock, tracks the board, and handles the
            setup. You still run the league. You just get to draft like
            everyone else for once.
          </p>
        </div>
      </div>
    </section>
  );
}
