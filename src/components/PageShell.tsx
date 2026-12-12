"use client";
import { LangProvider, useLang } from "./LangProvider";
import { Nav } from "./Top";
import { Footer, FloatingWA } from "./Bottom";
import { Kicker } from "./ui";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <LangProvider>
      <Nav />
      <main>{children}</main>
      <Footer />
      <FloatingWA />
    </LangProvider>
  );
}

export function PageHeader({ kicker, title, sub }: { kicker: string; title: string; sub: string }) {
  return (
    <section className="navy-mesh relative overflow-hidden px-4 pb-16 pt-36 text-white sm:px-6 md:pt-44">
      <div className="grid-lines absolute inset-0" />
      <div className="relative mx-auto max-w-6xl">
        <Kicker light>{kicker}</Kicker>
        <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl"><span className="gold-text">{title}</span></h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/75">{sub}</p>
      </div>
    </section>
  );
}

export function useT() {
  const { lang } = useLang();
  return <T extends Record<string, string>>(o: T) => o[lang] ?? o.fr;
}
