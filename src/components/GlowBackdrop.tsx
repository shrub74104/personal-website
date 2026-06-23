export default function GlowBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="animate-blob absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[#22d3ee]/20 blur-[110px]" />
      <div className="animate-blob absolute top-10 -right-20 h-96 w-96 rounded-full bg-[#a78bfa]/20 blur-[110px] [animation-delay:4s]" />
      <div className="animate-blob absolute top-1/2 left-1/4 h-80 w-80 rounded-full bg-[#f472b6]/15 blur-[110px] [animation-delay:8s]" />
      <div className="animate-blob absolute bottom-32 right-10 h-96 w-96 rounded-full bg-[#34d399]/15 blur-[110px] [animation-delay:2s]" />
      <div className="animate-blob absolute bottom-0 left-10 h-80 w-80 rounded-full bg-[#fbbf24]/15 blur-[110px] [animation-delay:6s]" />
    </div>
  );
}
