"use client";
import { LegalView } from "@/components/LegalView";
import { LEGAL_NOTICE } from "@/lib/legal";

export default function Page() {
  return <LegalView page={LEGAL_NOTICE} />;
}
