/*
 * "Coming for the 2027 season" label (26 Dec 2026). Stands where the Buy
 * buttons were: the app's checkout is still in test mode, so nobody can
 * really buy yet. Deliberately not a link or a button, and styled so it
 * doesn't look like one. Queue slice C.7 brings the Buy buttons back
 * (https://app.draftontheclock.com/purchase, Entry 208) when sales open.
 */

export default function ComingSoon({ onDark = false }: { onDark?: boolean }) {
  return (
    <p
      className={`mt-2 inline-flex w-fit items-center gap-2 text-lg font-bold ${
        onDark ? "text-white" : "text-text"
      }`}
    >
      <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-accent" />
      Coming for the 2027 season
    </p>
  );
}
