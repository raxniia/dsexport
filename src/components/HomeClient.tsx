"use client";
import { LangProvider } from "./LangProvider";
import type { NewsItem } from "@/lib/news";
import { NewsTicker } from "./NewsTicker";
import { Bulletin } from "./Bulletin";
import { Invest } from "./Invest";
import { Events } from "./Events";
import { FlagsBand, Hero, Journey, Nav, ProductBand } from "./Top";
import { About, Assistant, Hub, Services } from "./Middle";
import { Booking, Contact, FloatingWA, Footer, Knowledge, Network, Tools, Updates } from "./Bottom";

export default function HomeClient({ initialNews }: { initialNews: NewsItem[] }) {
  return (
    <LangProvider>
      <Nav />
      <main>
        <Hero />
        <NewsTicker initial={initialNews} />
        <ProductBand />
        <FlagsBand />
        <Network />
        <Journey />
        <Bulletin initial={initialNews} />
        <Invest />
        <Services />
        <About />
        <Events />
        <Assistant />
        <Hub />
        <Tools />
        <Knowledge />
        <Updates />
        <Booking />
        <Contact />
      </main>
      <Footer />
      <FloatingWA />
    </LangProvider>
  );
}
