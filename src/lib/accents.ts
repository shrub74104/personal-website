export type Accent = "cyan" | "violet" | "amber" | "emerald" | "pink";

type AccentClasses = {
  text: string;
  dot: string;
  border: string;
  glow: string;
  chip: string;
  solidButton: string;
};

export const accents: Record<Accent, AccentClasses> = {
  cyan: {
    text: "text-[#22d3ee]",
    dot: "bg-[#22d3ee]",
    border: "border-[#22d3ee]/40",
    glow: "hover:shadow-[0_0_32px_-8px_rgba(34,211,238,0.45)] hover:border-[#22d3ee]/60",
    chip: "bg-[#22d3ee]/10 text-[#22d3ee] border border-[#22d3ee]/30",
    solidButton: "bg-[#22d3ee] text-black hover:shadow-[0_0_24px_-2px_rgba(34,211,238,0.6)]",
  },
  violet: {
    text: "text-[#a78bfa]",
    dot: "bg-[#a78bfa]",
    border: "border-[#a78bfa]/40",
    glow: "hover:shadow-[0_0_32px_-8px_rgba(167,139,250,0.45)] hover:border-[#a78bfa]/60",
    chip: "bg-[#a78bfa]/10 text-[#a78bfa] border border-[#a78bfa]/30",
    solidButton: "bg-[#a78bfa] text-black hover:shadow-[0_0_24px_-2px_rgba(167,139,250,0.6)]",
  },
  amber: {
    text: "text-[#fbbf24]",
    dot: "bg-[#fbbf24]",
    border: "border-[#fbbf24]/40",
    glow: "hover:shadow-[0_0_32px_-8px_rgba(251,191,36,0.45)] hover:border-[#fbbf24]/60",
    chip: "bg-[#fbbf24]/10 text-[#fbbf24] border border-[#fbbf24]/30",
    solidButton: "bg-[#fbbf24] text-black hover:shadow-[0_0_24px_-2px_rgba(251,191,36,0.6)]",
  },
  emerald: {
    text: "text-[#34d399]",
    dot: "bg-[#34d399]",
    border: "border-[#34d399]/40",
    glow: "hover:shadow-[0_0_32px_-8px_rgba(52,211,153,0.45)] hover:border-[#34d399]/60",
    chip: "bg-[#34d399]/10 text-[#34d399] border border-[#34d399]/30",
    solidButton: "bg-[#34d399] text-black hover:shadow-[0_0_24px_-2px_rgba(52,211,153,0.6)]",
  },
  pink: {
    text: "text-[#f472b6]",
    dot: "bg-[#f472b6]",
    border: "border-[#f472b6]/40",
    glow: "hover:shadow-[0_0_32px_-8px_rgba(244,114,182,0.45)] hover:border-[#f472b6]/60",
    chip: "bg-[#f472b6]/10 text-[#f472b6] border border-[#f472b6]/30",
    solidButton: "bg-[#f472b6] text-black hover:shadow-[0_0_24px_-2px_rgba(244,114,182,0.6)]",
  },
};

export const accentCycle: Accent[] = ["cyan", "violet", "amber", "emerald", "pink"];
