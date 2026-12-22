import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Wordmark } from "@/components/wordmark";
import { getUser } from "@/lib/dal";
import { supabaseConfigured } from "@/lib/env";
import { safeNext } from "@/lib/safe-next";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const params = await searchParams;
  const next = safeNext(params.next);
  const open = supabaseConfigured();
  if (open && (await getUser())) redirect(next);

  return (
    <main className="grid min-h-dvh lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="flex flex-col px-5 py-8 sm:px-10 lg:px-16 lg:py-10">
        <Wordmark />
        <div className="my-auto w-full max-w-md py-14">
      <h1 className="mb-8 font-display text-[3.25rem] leading-none tracking-[-0.05em] text-ink">Sign in</h1>
      {open ? (
        <LoginForm next={next} linkError={params.error === "link"} />
      ) : (
        <p className="text-[15px] text-ink-2">
          Accounts open soon. In the meantime,{" "}
          <Link href="/try" className="text-accent underline underline-offset-4">
            see what Junior writes
          </Link>
          .
        </p>
      )}
      <p className="mt-10 text-sm text-muted">
        By signing in you agree to how Junior handles your data, set out in the{" "}
        <Link href="/privacy" className="text-accent underline underline-offset-4">
          privacy notice
        </Link>
        .
      </p>
        </div>
      </div>
      <div className="relative hidden bg-green lg:block">
        <Image src="/landing/hero-portrait.jpg" alt="" fill sizes="50vw" className="object-cover object-[50%_20%]" />
        <div className="absolute inset-x-0 bottom-0 bg-green px-10 py-9">
          <p className="max-w-[18ch] font-display text-4xl leading-[1.02] text-white">Your name. Your call.</p>
          <p className="mt-3 text-white/75">Nothing goes out until you approve it.</p>
        </div>
      </div>
    </main>
  );
}
