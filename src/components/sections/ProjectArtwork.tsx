import { VoiceBars } from "@/components/ui/VoiceBars";
import type { ArtworkName } from "@/data/portfolio";

/** Abstract placeholder art. It illustrates the idea, not the real app's screens. */

function Phone({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`absolute left-1/2 top-[15%] h-[30rem] w-[15rem] -translate-x-1/2 rounded-[2.300rem] border border-white/20 bg-[#24222f] p-1.5 shadow-[0_40px_80px_-20px_rgb(0_0_0/0.8)] ${className}`}
    >
      <div className="relative h-full overflow-hidden rounded-[1.900rem] bg-ink">
        <div className="mx-auto mt-2.5 h-5 w-16 rounded-full bg-black" />
        {children}
      </div>
    </div>
  );
}

function VoiceArtwork() {
  return (
    <>
      <div className="absolute left-1/2 top-1/2 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet/15" />
      <div className="absolute left-1/2 top-1/2 size-[25rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet/25" />
      <Phone>
        <div className="flex flex-col items-center px-5 pt-10">
          <div className="size-24 rounded-full bg-[radial-gradient(circle_at_32%_28%,#d8ccff,#8b68ff_45%,#3b5fc4)] shadow-[0_0_60px_rgb(139_104_255/0.5)]" />
          <VoiceBars className="mt-8 h-16 gap-1.5" />
          <div className="mt-7 h-2.5 w-36 rounded-full bg-white/15" />
          <div className="mt-2.5 h-2.5 w-24 rounded-full bg-white/10" />
        </div>
      </Phone>
    </>
  );
}

function RouteArtwork() {
  return (
    <Phone>
      <svg viewBox="0 0 228 440" className="absolute inset-0 size-full" fill="none">
        <g stroke="white" strokeOpacity="0.07" strokeWidth="9">
          <path d="M-10 96h250M-10 186h250M-10 288h250M46-10v460M126-10v460M196-10v460" />
        </g>
        <path
          d="M46 246v-60h80V96h70"
          stroke="#7fb2ff"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="8 6"
          className="animate-[dash_1.400s_linear_infinite]"
        />
        <circle cx="46" cy="246" r="9" fill="#0b0b10" stroke="#7fb2ff" strokeWidth="4" />
        <circle cx="196" cy="96" r="18" fill="#7fb2ff" fillOpacity="0.2" />
        <circle cx="196" cy="96" r="8" fill="#7fb2ff" />
      </svg>
      <div className="absolute inset-x-3 top-[17rem] flex items-center gap-3 rounded-2xl border border-white/10 bg-raised p-3">
        <div className="size-10 rounded-xl bg-sky/25" />
        <div className="flex-1 space-y-2">
          <div className="h-2.5 w-4/5 rounded-full bg-white/20" />
          <div className="h-2 w-1/2 rounded-full bg-white/10" />
        </div>
      </div>
    </Phone>
  );
}

function CatalogueArtwork() {
  const tiles = ["bg-violet/30", "bg-sky/20", "bg-white/10", "bg-violet/20", "bg-sky/30", "bg-white/10"];
  return (
    <Phone>
      <div className="flex gap-2 px-4 pt-6">
        <div className="h-6 w-16 rounded-full bg-violet/70" />
        <div className="h-6 w-14 rounded-full bg-white/10" />
        <div className="h-6 w-14 rounded-full bg-white/10" />
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 px-4">
        {tiles.map((tone, i) => (
          <div key={i}>
            <div className={`h-24 rounded-2xl ${tone}`} />
            <div className="mt-2 h-2 w-3/4 rounded-full bg-white/20" />
          </div>
        ))}
      </div>
    </Phone>
  );
}

const artworks: Record<ArtworkName, () => React.ReactNode> = {
  voice: VoiceArtwork,
  route: RouteArtwork,
  catalogue: CatalogueArtwork,
};

export function ProjectArtwork({ name }: { name: ArtworkName }) {
  const Artwork = artworks[name];
  return <Artwork />;
}
