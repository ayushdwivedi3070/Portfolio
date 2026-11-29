'use client';

export const QuoteAsciiSection = () => {
  return (
    <section className="border-t border-[var(--border)] bg-[var(--background)] px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-4xl text-center">
        <blockquote className="text-xl font-medium italic leading-relaxed text-[var(--foreground)] sm:text-2xl">
          &ldquo;Any fool can write code that a computer can understand.
          <br className="hidden sm:inline" /> Good programmers write code that humans can understand.&rdquo;
        </blockquote>
        <p className="mono-label mt-4 text-xs text-[var(--muted)]">
          — Martin Fowler, Software Engineer &amp; Author
        </p>
      </div>
    </section>
  );
};
