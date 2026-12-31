import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="shell flex min-h-svh flex-col items-start justify-center gap-6">
      <h1 className="section-title">This page isn&apos;t here.</h1>
      <p className="max-w-md text-lg text-muted">The link may be old, or the address may have a typo.</p>
      <ButtonLink href="/">Go to the homepage</ButtonLink>
    </div>
  );
}
