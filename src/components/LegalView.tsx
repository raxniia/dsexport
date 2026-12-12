"use client";
import { PageShell, PageHeader } from "./PageShell";
import { useLang } from "./LangProvider";
import type { LegalPage } from "@/lib/legal";
import type { Lang } from "@/lib/i18n";

function Body({ page }: { page: Record<Lang, LegalPage> }) {
  const { lang } = useLang();
  const p = page[lang] ?? page.fr;
  return (
    <>
      <PageHeader kicker={p.kicker} title={p.title} sub={p.sub} />
      <section className="bg-soft px-4 py-14 sm:px-6 md:py-20">
        <div className="mx-auto max-w-3xl space-y-4">
          {p.sections.map((s) => (
            <article key={s.h} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-ink/5 sm:p-6">
              <h2 className="font-display text-lg font-bold text-ink">{s.h}</h2>
              {s.p.length > 1 && !s.h.startsWith("2") ? (
                <ul className="mt-3 list-disc space-y-1.5 ps-5 leading-relaxed text-ink/85">{s.p.map((x) => <li key={x}>{x}</li>)}</ul>
              ) : (
                s.p.map((x) => <p key={x} className="mt-3 leading-relaxed text-ink/85">{x}</p>)
              )}
            </article>
          ))}
          <p className="text-xs text-muted">{p.updated}</p>
        </div>
      </section>
    </>
  );
}

export function LegalView({ page }: { page: Record<Lang, LegalPage> }) {
  return <PageShell><Body page={page} /></PageShell>;
}
