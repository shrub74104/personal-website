import Header from "@/components/Header";
import Section from "@/components/Section";
import GlowBackdrop from "@/components/GlowBackdrop";
import { accents, accentCycle } from "@/lib/accents";
import {
  education,
  experience,
  funFacts,
  profile,
  projects,
  skills,
} from "@/lib/data";
import { basePath } from "@/lib/site-config";

export default function Home() {
  return (
    <div id="top" className="relative flex flex-1 flex-col font-sans">
      <GlowBackdrop />
      <Header />

      <main className="relative mx-auto w-full max-w-4xl flex-1 px-6">
        {/* Hero */}
        <section className="relative flex flex-col gap-5 py-24">
          <h1 className="bg-gradient-to-r from-[#22d3ee] via-[#a78bfa] to-[#f472b6] bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-6xl">
            {profile.name}
          </h1>
          <p className="font-mono text-lg text-zinc-300">{profile.tagline}</p>
          <p className="max-w-xl text-base leading-7 text-zinc-400">
            {profile.bio}
          </p>
          <div className="mt-2 flex flex-wrap gap-3 text-sm">
            <a
              href={`${basePath}/resume.pdf`}
              download
              className={`rounded-lg px-4 py-2 font-mono font-semibold transition-all ${accents.cyan.solidButton}`}
            >
              ./download-resume
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-lg border border-white/15 px-4 py-2 font-mono font-medium text-zinc-200 transition-colors hover:border-[#a78bfa]/60 hover:text-[#a78bfa]"
            >
              Email
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/15 px-4 py-2 font-mono font-medium text-zinc-200 transition-colors hover:border-[#f472b6]/60 hover:text-[#f472b6]"
            >
              LinkedIn
            </a>
          </div>
        </section>

        {/* About / Fun Facts — bento grid */}
        <Section id="about" index="01" title="About" accent="violet">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {funFacts.map((fact, i) => {
              const accent = accentCycle[i % accentCycle.length];
              const big = i === 0;
              return (
                <div
                  key={fact}
                  className={`rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm leading-6 text-zinc-300 backdrop-blur transition-all ${accents[accent].glow} ${
                    big ? "col-span-2 row-span-2" : "col-span-2 sm:col-span-1"
                  }`}
                >
                  <span
                    className={`mb-3 inline-block h-2 w-2 rounded-full ${accents[accent].dot}`}
                  />
                  <p>{fact}</p>
                </div>
              );
            })}
          </div>
        </Section>

        {/* Experience */}
        <Section id="experience" index="02" title="Experience" accent="cyan">
          <div className="flex flex-col gap-8 border-l border-white/10 pl-6">
            {experience.map((job, i) => {
              const accent = accentCycle[i % accentCycle.length];
              return (
                <div key={`${job.role}-${job.org}`} className="relative">
                  <span
                    className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-black ${accents[accent].dot}`}
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="font-semibold text-zinc-50">
                      {job.role} <span className={accents[accent].text}>· {job.org}</span>
                    </h3>
                    <span className="font-mono text-xs text-zinc-500">
                      {job.period}
                    </span>
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-zinc-400">
                    {job.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Section>

        {/* Projects */}
        <Section id="projects" index="03" title="Projects" accent="pink">
          <div className="grid gap-5 sm:grid-cols-2">
            {projects.map((project, i) => {
              const accent = accentCycle[i % accentCycle.length];
              return (
                <div
                  key={project.title}
                  className={`group flex flex-col gap-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all ${accents[accent].glow}`}
                >
                  <div
                    className={`h-1 w-10 rounded-full ${accents[accent].dot}`}
                  />
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-zinc-50">
                      {project.title}
                    </h3>
                    <span className="font-mono text-xs text-zinc-500">
                      {project.period}
                    </span>
                  </div>
                  <ul className="list-disc space-y-1 pl-5 text-sm leading-6 text-zinc-400">
                    {project.description.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <div className="mt-1 flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className={`rounded-full px-3 py-1 font-mono text-xs ${accents[accent].chip}`}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Section>

        {/* Education */}
        <Section id="education" index="04" title="Education" accent="amber">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-semibold text-zinc-50">
                {education.school}
              </h3>
              <span className="font-mono text-xs text-zinc-500">
                {education.period}
              </span>
            </div>
            <p className="mt-1 text-sm text-zinc-400">{education.degree}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {education.coursework.map((course) => (
                <span
                  key={course}
                  className={`rounded-full px-3 py-1 font-mono text-xs ${accents.amber.chip}`}
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </Section>

        {/* Skills */}
        <Section id="skills" index="05" title="Stack" accent="emerald">
          <div className="grid gap-5 sm:grid-cols-2">
            {Object.entries(skills).map(([category, items], i) => {
              const accent = i === 0 ? "emerald" : "cyan";
              return (
                <div
                  key={category}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <h3 className="mb-3 font-mono text-sm font-semibold text-zinc-50">
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <span
                        key={item}
                        className={`rounded-full px-3 py-1 font-mono text-xs ${accents[accent].chip}`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" index="06" title="Contact" accent="violet">
          <div className="flex flex-col gap-2 font-mono text-sm text-zinc-400">
            <a className="transition-colors hover:text-[#a78bfa]" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <a className="transition-colors hover:text-[#a78bfa]" href={`tel:${profile.phone}`}>
              {profile.phone}
            </a>
            <a
              className="transition-colors hover:text-[#a78bfa]"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              {profile.linkedin}
            </a>
          </div>
        </Section>
      </main>

      <footer className="border-t border-white/10 py-8 text-center font-mono text-xs text-zinc-500">
        © {new Date().getFullYear()} {profile.name} — built with Next.js
      </footer>
    </div>
  );
}
