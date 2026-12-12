"use client";
import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Building2, FileText, AlertTriangle, ExternalLink, CalendarDays } from "lucide-react";
import { PageShell, PageHeader, useT } from "@/components/PageShell";
import { PillButton } from "@/components/ui";
import { JOURNEY_PAGE as P, STEPS } from "@/lib/journey";

function Content() {
  const tr = useT();
  const [open, setOpen] = useState<number>(0);
  return (
    <>
      <PageHeader kicker={tr(P.kicker)} title={tr(P.title)} sub={tr(P.sub)} />
      <section className="bg-soft px-4 py-14 sm:px-6 md:py-20">
        <div className="mx-auto max-w-4xl">
          <ol className="space-y-3">
            {STEPS.map((s, i) => {
              const isOpen = open === i;
              return (
                <li key={i} id={`etape-${i + 1}`} className="scroll-mt-28 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink/5">
                  <button onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}
                    className="flex w-full items-center gap-4 p-4 text-start sm:p-5">
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full font-display text-sm font-bold ${isOpen ? "gold-bg text-ink" : "bg-ink text-gold-light"}`}>{i + 1}</span>
                    <span className="flex-1">
                      <span className="block font-display text-base font-bold text-ink sm:text-lg">{tr(s.title)}</span>
                      {!isOpen && <span className="mt-0.5 block text-sm text-muted line-clamp-1">{tr(s.what)}</span>}
                    </span>
                    <ChevronDown size={20} className={`shrink-0 text-brand transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  {isOpen && (
                    <div className="border-t border-ink/5 px-4 pb-5 pt-4 sm:px-5">
                      <p className="leading-relaxed text-ink/85">{tr(s.what)}</p>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-xl bg-soft p-4">
                          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-dark"><Building2 size={14} />{tr(P.org)}</p>
                          <p className="mt-1.5 text-sm text-ink">{tr(s.org)}</p>
                        </div>
                        <div className="rounded-xl bg-soft p-4">
                          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-dark"><FileText size={14} />{tr(P.docs)}</p>
                          <p className="mt-1.5 text-sm text-ink">{tr(s.docs)}</p>
                        </div>
                      </div>
                      <p className="mt-3 flex items-start gap-2 rounded-xl border-s-4 border-brand bg-cream p-3 text-sm text-ink">
                        <AlertTriangle size={16} className="mt-0.5 shrink-0 text-brand-dark" /><span><b>{tr(P.tips)} :</b> {tr(s.tips)}</span>
                      </p>
                      {s.source && (
                        <a href={s.source.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-dark hover:underline">
                          <ExternalLink size={14} />{tr(P.text)} : {tr(s.source.label)}
                        </a>
                      )}
                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <span className="text-sm text-muted">{tr(P.help)}</span>
                        <Link href="/#booking" className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-navy-2"><CalendarDays size={15} />{tr(P.helpCta)}</Link>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
          <p className="mt-8 text-sm leading-relaxed text-muted">{tr(P.disclaimer)}</p>
          <p className="mt-2 text-xs text-muted">{tr(P.updated)}</p>
          <div className="mt-8"><PillButton href="/textes" variant="dark">{tr({ fr: "Voir les lois et textes", ar: "اطّلع على القوانين والنصوص", en: "See the laws and texts" })}</PillButton></div>
        </div>
      </section>
    </>
  );
}

export default function ExporterPage() {
  return <PageShell><Content /></PageShell>;
}
