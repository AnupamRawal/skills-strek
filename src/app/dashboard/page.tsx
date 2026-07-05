import { prisma } from "@/lib/prisma";
import { createClient } from "@/utils/supabase/server";
import { logoutAction } from "./actions";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const profile = await prisma.user.findUnique({ where: { id: user.id } });

  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="text-2xl font-semibold">
        Welcome back{profile?.username ? `, ${profile.username}` : ""}
      </h1>
      <p className="mt-2 text-neutral-600">{user.email}</p>
      <form action={logoutAction} className="mt-6">
        <button className="rounded border px-4 py-2">Sign out</button>
      </form>
    </main>
  );
}
