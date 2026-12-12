"use client";
import { LegalView } from "@/components/LegalView";
import { PRIVACY } from "@/lib/legal";

export default function Page() {
  return <LegalView page={PRIVACY} />;
}
