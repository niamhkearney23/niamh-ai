export default function Loading() {
  return (
    <div className="flex min-h-[60svh] items-center justify-center gap-4 px-5">
      <p className="serif text-3xl">thinking unnecessarily hard</p>
      <span className="typing-dots" aria-hidden>
        <span />
        <span />
        <span />
      </span>
    </div>
  );
}
