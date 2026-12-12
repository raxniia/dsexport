"use client";
import { ExternalLink, Scale, Landmark } from "lucide-react";
import { PageShell, PageHeader, useT } from "@/components/PageShell";
import { LAWS, LAWS_PAGE as P, OFFICIAL_SOURCES, JOURNEY_PAGE } from "@/lib/journey";

function Content() {
  const tr = useT();
  return (
    <>
      <PageHeader kicker={tr(P.kicker)} title={tr(P.title)} sub={tr(P.sub)} />
      <section className="bg-soft px-4 py-14 sm:px-6 md:py-20">
        <div className="mx-auto max-w-4xl space-y-4">
          {LAWS.map((l, i) => (
            <article key={i} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-ink/5 sm:p-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand-dark"><Scale size={13} />{tr(l.theme)}</span>
              <h2 className="mt-3 font-display text-lg font-bold text-ink sm:text-xl">{tr(l.title)}</h2>
              <p className="mt-1 text-sm text-muted">{tr(l.jo)}</p>
              <p className="mt-3 leading-relaxed text-ink/85">{tr(l.summary)}</p>
              <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
                <a href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-brand-dark hover:underline"><ExternalLink size={14} />{tr(P.read)}</a>
                {l.urlAr && <a href={l.urlAr} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-brand-dark hover:underline"><ExternalLink size={14} />{tr(P.readAr)}</a>}
              </div>
            </article>
          ))}
          <p className="text-sm text-muted">{tr(P.soon)}</p>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-ink/5 sm:p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink"><Landmark size={18} className="text-brand" />{tr(P.sources)}</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {OFFICIAL_SOURCES.map((s) => (
                <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-ink hover:text-brand-dark"><ExternalLink size={13} />{s.name}</a></li>
              ))}
            </ul>
          </div>
          <p className="text-sm leading-relaxed text-muted">{tr(JOURNEY_PAGE.disclaimer)}</p>
        </div>
      </section>
    </>
  );
}

export default function TextesPage() {
  return <PageShell><Content /></PageShell>;
}
