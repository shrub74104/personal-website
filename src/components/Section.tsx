import { accents, type Accent } from "@/lib/accents";

export default function Section({
  id,
  index,
  title,
  accent = "cyan",
  children,
}: {
  id: string;
  index: string;
  title: string;
  accent?: Accent;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-16">
      <h2 className="mb-7 flex items-baseline gap-2 font-mono text-lg">
        <span className={accents[accent].text}>{index}</span>
        <span className="text-zinc-500">{"//"}</span>
        <span className="font-semibold tracking-tight text-zinc-50">
          {title}
        </span>
      </h2>
      {children}
    </section>
  );
}
