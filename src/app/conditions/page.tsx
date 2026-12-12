"use client";
import { LegalView } from "@/components/LegalView";
import { TERMS } from "@/lib/legal";

export default function Page() {
  return <LegalView page={TERMS} />;
}
