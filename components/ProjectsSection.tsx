"use client";

import { useState } from "react";

export type ProjectCategory = "all" | "live" | "ai" | "fullstack";

export type Project = {
  title: string;
  status: "live" | "in progress";
  category: Exclude<ProjectCategory, "all" | "live">[];
  highlight?: string;
  desc: string;
  tags: string[];
  liveUrl?: string;
  sourceUrl?: string;
  privateRepo?: boolean;
};

export type MoreBuild = {
  title: string;
  desc: string;
  tags: string[];
  sourceUrl: string;
};

const filters: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "live", label: "Live" },
  { id: "ai", label: "AI & Agents" },
  { id: "fullstack", label: "Full-Stack" },
];

export default function ProjectsSection({
  projects,
  moreBuilds,
}: {
  projects: Project[];
  moreBuilds: MoreBuild[];
}) {
  const [active, setActive] = useState<ProjectCategory>("all");

  const filtered = projects.filter((project) => {
    if (active === "all") return true;
    if (active === "live") return project.status === "live";
    return project.category.includes(active);
  });

  return (
    <div>
      {/* Filter tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div
          role="tablist"
          aria-label="Filter projects"
          className="inline-flex flex-wrap gap-1.5 p-1 rounded-full border border-line bg-surface-muted/70"
        >
          {filters.map((filter) => {
            const isSelected = active === filter.id;
            const count = projects.filter((p) => {
              if (filter.id === "all") return true;
              if (filter.id === "live") return p.status === "live";
              return p.category.includes(filter.id);
            }).length;

            return (
              <button
                key={filter.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActive(filter.id)}
                className={`px-3.5 py-1.5 rounded-full text-[12.5px] font-medium transition-all ${
                  isSelected
                    ? "bg-ink text-bg shadow-sm"
                    : "text-ink-dim hover:text-ink"
                }`}
              >
                {filter.label}
                <span
                  className={`ml-1.5 font-mono text-[10.5px] ${
                    isSelected ? "opacity-75" : "text-ink-faint"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[11.5px] text-ink-faint">
          Showing {filtered.length} of {projects.length} projects
        </span>
      </div>

      {/* Main 2-column project grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        {filtered.map((project) => {
          const originalIndex = projects.findIndex((p) => p.title === project.title);
          const number = String(originalIndex + 1).padStart(2, "0");
          const isLive = project.status === "live";

          return (
            <article
              key={project.title}
              className="group flex flex-col p-6 md:p-7 rounded-2xl border border-line bg-surface hover:border-line-strong transition-all card-shadow"
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[11.5px] text-ink-faint">
                    {number}
                  </span>
                  {project.highlight && (
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] px-2 py-0.5 rounded-full bg-accent-soft text-accent">
                      {project.highlight}
                    </span>
                  )}
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] ${
                    isLive ? "text-live" : "text-wip"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isLive ? "bg-live" : "bg-wip"
                    }`}
                  />
                  {project.status}
                </span>
              </div>

              <h3 className="font-serif text-[1.9rem] leading-[1.1] tracking-tight text-ink mb-3 group-hover:text-accent transition-colors">
                {project.title}
              </h3>

              <p className="text-[14.5px] leading-[1.65] text-ink-dim mb-6 flex-1">
                {project.desc}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[11px] text-ink-dim bg-surface-muted/80 border border-line/80 rounded-md px-2 py-0.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-line flex items-center gap-5 text-[13px] font-medium">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ink hover:text-accent underline decoration-line underline-offset-4 hover:decoration-accent transition-colors"
                  >
                    Live site
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
                {project.sourceUrl && (
                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ink-dim hover:text-accent underline decoration-transparent underline-offset-4 hover:decoration-accent transition-colors"
                  >
                    Source code
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
                {project.privateRepo && (
                  <span className="ml-auto font-mono text-[11px] text-ink-faint">
                    Private repository
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Additional GitHub builds as clean editorial rows */}
      <div className="mt-14">
        <div className="flex items-baseline justify-between mb-4">
          <h3 className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-ink-faint">
            More builds on GitHub
          </h3>
          <a
            href="https://github.com/adieesingh?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11.5px] text-ink-dim hover:text-accent transition-colors"
          >
            All repositories ↗
          </a>
        </div>

        <div className="divide-y divide-line border-t border-b border-line">
          {moreBuilds.map((build) => (
            <a
              key={build.title}
              href={build.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-1 md:grid-cols-[240px_1fr_auto] gap-2 md:gap-6 items-baseline py-4 hover:bg-surface/60 px-2 -mx-2 rounded-lg transition-colors"
            >
              <div className="font-serif text-[1.35rem] leading-tight text-ink group-hover:text-accent transition-colors">
                {build.title}
              </div>
              <div className="text-[14px] text-ink-dim">
                <span>{build.desc}</span>
                <span className="hidden lg:inline font-mono text-[11px] text-ink-faint ml-2.5">
                  {build.tags.join(" · ")}
                </span>
              </div>
              <span className="font-mono text-[12px] text-ink-faint group-hover:text-accent group-hover:translate-x-0.5 transition-all">
                GitHub ↗
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
