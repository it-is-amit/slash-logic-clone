"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { projects } from "@/lib/site-content";

function projectInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("");
}

export function ProjectExplorer() {
  const [serviceFilter, setServiceFilter] = useState("all");
  const [industryFilter, setIndustryFilter] = useState("all");

  const serviceOptions = Array.from(new Set(projects.map((project) => project.service)));
  const industryOptions = Array.from(new Set(projects.map((project) => project.industry)));
  const filteredProjects = useMemo(
    () => projects.filter((project) =>
      (serviceFilter === "all" || project.service === serviceFilter) &&
      (industryFilter === "all" || project.industry === industryFilter),
    ),
    [serviceFilter, industryFilter],
  );
  const hasFilters = serviceFilter !== "all" || industryFilter !== "all";

  return (
    <>
      <div className="grid gap-4 rounded-3xl border border-border bg-card p-4 sm:gap-5 sm:p-6 lg:grid-cols-12 lg:items-end">
        <div className="min-w-0 lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">Explore projects</p>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">Filter these projects by the kind of work or industry context.</p>
        </div>
        <div className="grid min-w-0 gap-3 sm:grid-cols-2 lg:col-span-7">
          <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Service
            <select className="min-h-11 w-full min-w-0 rounded-xl border border-input bg-background px-3 text-sm font-medium normal-case tracking-normal text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" value={serviceFilter} onChange={(event) => setServiceFilter(event.target.value)}>
              <option value="all">All services</option>
              {serviceOptions.map((service) => <option key={service} value={service}>{service}</option>)}
            </select>
          </label>
          <label className="grid min-w-0 gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Industry
            <select className="min-h-11 w-full min-w-0 rounded-xl border border-input bg-background px-3 text-sm font-medium normal-case tracking-normal text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" value={industryFilter} onChange={(event) => setIndustryFilter(event.target.value)}>
              <option value="all">All industries</option>
              {industryOptions.map((industry) => <option key={industry} value={industry}>{industry}</option>)}
            </select>
          </label>
        </div>
      </div>

      <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">Showing {filteredProjects.length} {filteredProjects.length === 1 ? "project" : "projects"}.</p>
      {filteredProjects.length > 0 ? (
        <div className="mt-4 grid items-stretch gap-4 lg:grid-cols-12">
          {filteredProjects.map((project, index) => (
            <article className={`project-card group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition duration-300 motion-reduce:transition-none hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:shadow-xl ${index === 0 && !hasFilters ? "lg:col-span-7" : index === 1 && !hasFilters ? "lg:col-span-5" : "lg:col-span-6"}`} key={project.slug}>
              <div className="relative h-48 overflow-hidden bg-secondary sm:h-64">
                {project.image ? (
                  <Image src={project.image} alt={project.alt ?? ""} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 55vw, 48vw" className="project-art object-cover object-top" />
                ) : (
                  <div aria-hidden="true" className="absolute inset-0 bg-hero">
                    <div className="site-grid-texture absolute inset-0 opacity-25" />
                    <div className="absolute -right-16 -top-20 size-64 rounded-full bg-primary/30 blur-2xl" />
                    <div className="absolute -left-10 bottom-0 size-56 rounded-full bg-tone-lilac/25 blur-2xl" />
                    <span className="absolute inset-0 grid place-items-center font-display text-6xl font-semibold tracking-tight text-hero-foreground/15 sm:text-7xl">{projectInitials(project.name)}</span>
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-primary">{project.category}</p>
                <h2 className="mt-2 font-display text-balance text-xl font-semibold leading-tight sm:text-2xl">{project.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                <a className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-primary transition-all hover:gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" href={project.url} target="_blank" rel="noreferrer">
                  Visit live site <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-3xl border border-dashed border-border bg-card px-6 py-12 text-center">
          <p className="font-display text-xl font-semibold">No projects match those filters.</p>
          <button className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" type="button" onClick={() => { setServiceFilter("all"); setIndustryFilter("all"); }}>
            <RotateCcw className="size-4" aria-hidden="true" /> Clear filters
          </button>
        </div>
      )}

      <div className="mt-7 flex flex-col gap-4 border-t border-border pt-5 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:pt-6">
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">Every project here links to a live website. Descriptions follow what each site publishes; no performance results are claimed.</p>
        <Link className="inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-border px-4 py-2 text-sm font-semibold transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" href="/services">Explore services <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
      </div>
    </>
  );
}
