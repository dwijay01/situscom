export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg-primary)]">
      <div className="flex flex-col items-center gap-4">
        {/* Animated logo placeholder */}
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 rounded-xl border-2 border-[var(--color-border-hover)] animate-pulse" />
          <div className="absolute inset-2 rounded-lg bg-[var(--color-brand-green-glow)] animate-pulse" />
          <div className="absolute inset-0 flex items-center justify-center text-[var(--color-brand-green)] text-xs font-bold">
            {"</>"}
          </div>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-[var(--color-brand-green)] animate-[typing-dot_1.4s_infinite_0s]" />
          <div className="w-2 h-2 rounded-full bg-[var(--color-brand-green)] animate-[typing-dot_1.4s_infinite_0.2s]" />
          <div className="w-2 h-2 rounded-full bg-[var(--color-brand-green)] animate-[typing-dot_1.4s_infinite_0.4s]" />
        </div>
      </div>
    </div>
  );
}
