import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ProjectCard } from "@/components/Work";
import { PROJECTS } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work · ANKIT · being_frzi",
  description: "Live projects by Ankit, also known as being_frzi.",
};

export default function WorkPage() {
  return (
    <main className="paper-grid relative flex min-h-screen w-full flex-col overflow-x-clip text-ink">
      <Header />

      <section className="relative z-10 px-4 pb-24 pt-32 sm:px-8 sm:pt-36">
        <div className="mx-auto max-w-6xl">
          <a
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-hairline bg-paper/85 px-4 font-mono text-[11px] uppercase tracking-widest2 text-inkSoft backdrop-blur-sm transition-colors hover:bg-ink hover:text-paper"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Back to Home
          </a>

          <div className="mt-10 border-b border-hairline pb-9">
            <p className="font-mono text-[10px] uppercase tracking-widest2 text-muted">
              Work &middot; Live projects
            </p>
            <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[0.98] sm:text-6xl">
              Projects that are live.
              <br />
              Tap one and see.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-inkSoft sm:text-base">
              Four projects, each with a direct link to the live site.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {PROJECTS.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
