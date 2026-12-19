"use client";
import Link from "next/link";
import { Handshake, Globe2, Building2, Search, ShieldCheck, MessageCircle, CalendarDays } from "lucide-react";
import { PageShell, PageHeader, useT } from "@/components/PageShell";
import { BUREAU as B } from "@/lib/bureau";
import { waLink } from "@/lib/site";

const ICONS = [Globe2, Handshake, Building2, Search];

function Content() {
  const tr = useT();
  return (
    <>
      <PageHeader kicker={tr(B.kicker)} title={tr(B.title)} sub={tr(B.sub)} />
      <section className="bg-soft px-4 py-14 sm:px-6 md:py-20">
        <div className="mx-auto max-w-5xl space-y-12">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">{tr(B.servicesTitle)}</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {B.services.map((s, i) => {
                const I = ICONS[i];
                return (
                  <div key={i} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-ink/5">
                    <I size={22} className="text-brand" />
                    <h3 className="mt-3 font-display text-lg font-bold text-ink">{tr(s.t)}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink/80">{tr(s.d)}</p>
                  </div>
                );
              })}
            </div>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">{tr(B.stepsTitle)}</h2>
            <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {B.steps.map((s, i) => (
                <li key={i} className="rounded-2xl bg-white p-5 ring-1 ring-ink/5">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-ink font-display text-sm font-bold text-gold-light">{i + 1}</span>
                  <p className="mt-3 text-sm leading-relaxed text-ink">{tr(s)}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">{tr(B.sectorsTitle)}</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {B.sectors.map((s, i) => <span key={i} className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink ring-1 ring-ink/10">{tr(s)}</span>)}
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6 ring-1 ring-ink/5">
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-ink"><ShieldCheck size={22} className="text-brand" />{tr(B.rulesTitle)}</h2>
            <ul className="mt-4 list-disc space-y-2 ps-5 text-sm leading-relaxed text-ink/85">
              {B.rules.map((r, i) => <li key={i}>{tr(r)}</li>)}
            </ul>
          </div>
          <div className="navy-mesh rounded-[28px] p-8 text-white">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">{tr(B.ctaTitle)}</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={waLink(tr(B.waMsg))} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white hover:brightness-95"><MessageCircle size={16} />{tr(B.ctaWa)}</a>
              <Link href="/#booking" className="inline-flex items-center gap-2 rounded-full gold-bg px-5 py-3 text-sm font-semibold text-ink"><CalendarDays size={16} />{tr(B.ctaBook)}</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function BureauPage() {
  return <PageShell><Content /></PageShell>;
}
