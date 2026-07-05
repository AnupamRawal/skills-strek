import { loginAction, signupAction } from "./actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center gap-4 px-6">
      <h1 className="text-2xl font-semibold">Welcome to SkillStreak</h1>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <form className="flex flex-col gap-3">
        <input
          name="username"
          placeholder="Username (for sign up)"
          className="rounded border px-3 py-2"
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          required
          className="rounded border px-3 py-2"
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          required
          className="rounded border px-3 py-2"
        />
        <div className="flex gap-2">
          <button
            formAction={loginAction}
            className="flex-1 rounded bg-neutral-900 px-4 py-2 text-white"
          >
            Log in
          </button>
          <button
            formAction={signupAction}
            className="flex-1 rounded border px-4 py-2"
          >
            Sign up
          </button>
        </div>
      </form>
    </main>
  );
}
