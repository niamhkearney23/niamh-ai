import Link from "next/link";
import { NavLinks } from "@/components/nav-links";
import { ThemeToggle } from "@/components/theme-toggle";
import { Wordmark } from "@/components/wordmark";
import { requireProfile } from "@/lib/dal";

function SignOut() {
  return (
    <form action="/auth/signout" method="post">
      <button type="submit" className="h-9 rounded-full px-3 text-sm whitespace-nowrap text-white/75 hover:bg-white/10 hover:text-white">
        Sign out
      </button>
    </form>
  );
}

export default async function AppLayout({ children }: LayoutProps<"/">) {
  const profile = await requireProfile();

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[232px_minmax(0,1fr)]">
      <header className="on-green flex items-center justify-between gap-3 bg-green px-5 py-3 lg:sticky lg:top-0 lg:h-dvh lg:flex-col lg:items-stretch lg:justify-start lg:overflow-y-auto lg:px-4 lg:py-7">
        <Wordmark href="/draft" tone="white" className="lg:mx-4" />
        <div className="hidden lg:mt-8 lg:block">
          <NavLinks placement="side" />
        </div>
        <div className="flex items-center gap-1 lg:mt-auto lg:flex-col lg:items-stretch lg:gap-3 lg:border-t lg:border-white/15 lg:pt-5">
          <div className="hidden px-4 lg:block">
            <p className="truncate text-[15px] text-white">{profile.full_name}</p>
            <p className="truncate text-sm text-white/65">{profile.firm}</p>
          </div>
          <div className="flex items-center gap-1 lg:px-1">
            <ThemeToggle />
            <SignOut />
          </div>
        </div>
      </header>

      <div className="flex min-w-0 flex-col pb-20 lg:min-h-dvh lg:pb-0">
        <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 sm:px-8 lg:px-10 lg:py-12">{children}</main>
        <footer className="mx-auto flex w-full max-w-6xl flex-wrap justify-between gap-2 px-5 py-6 text-sm text-muted sm:px-8 lg:px-10">
          <span>Nothing is published without your approval.</span>
          <span className="flex gap-5">
            <Link href="/privacy" className="hover:text-ink">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-ink">
              Terms
            </Link>
          </span>
        </footer>
      </div>

      <div className="on-green fixed inset-x-0 bottom-0 z-20 bg-green pb-[env(safe-area-inset-bottom)] lg:hidden">
        <NavLinks placement="bottom" />
      </div>
    </div>
  );
}
