import { profile } from "@/data/portfolio";

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return vercel ? `https://${vercel}` : "http://localhost:3000";
}

export const site = {
  url: resolveSiteUrl(),
  title: `${profile.name} | Flutter Developer & Software Engineer`,
  description:
    "Portfolio of Nikhil Kumar, a Flutter Developer building production mobile apps with REST APIs, Firebase and AI-powered features.",
};
