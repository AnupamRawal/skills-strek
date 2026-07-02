import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="text-5xl font-semibold tracking-tight">SkillStreak</h1>
      <p className="max-w-xl text-lg text-neutral-600">
        Build a daily learning habit. Log what you study, keep your streak
        alive, and show the world a public profile that proves you ship every
        day.
      </p>
      <Link
        href="/signup"
        className="rounded-lg bg-neutral-900 px-6 py-3 text-white transition hover:bg-neutral-700"
      >
        Start your streak
      </Link>
    </main>
  );
}
