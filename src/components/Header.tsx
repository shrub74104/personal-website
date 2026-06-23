import Link from "next/link";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-md">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <Link
          href="#top"
          className="font-mono text-sm font-medium text-zinc-100"
        >
          <span className="text-[#22d3ee]">~/</span>max-geddes
        </Link>
        <nav className="flex gap-5 font-mono text-sm text-zinc-500">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[#22d3ee]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
