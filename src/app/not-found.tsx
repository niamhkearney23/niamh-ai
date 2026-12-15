import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[80svh] flex-col justify-end bg-acid px-5 pb-16 pt-28 sm:px-8">
      <p className="wide text-[22vw] leading-none text-tomato md:text-[16vw]">404</p>
      <h1 className="serif mt-6 max-w-4xl" style={{ fontSize: "clamp(2.5rem, 5vw, 5rem)" }}>
        AI couldn&apos;t find this either.
      </h1>
      <p className="mt-4 text-lg">Neither of us has tested that page yet.</p>
      <Link href="/" className="underline-grow mt-8 self-start font-medium">
        ← Back home
      </Link>
    </div>
  );
}
