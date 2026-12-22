"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  ArrowUpRight,
  X,
  Clock,
  Layers,
  CheckCircle2,
  Building2,
  Info,
} from "lucide-react";
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/company";
import { cn } from "@/lib/utils";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Civil & Infrastructure",
  "Commercial",
  "Residential",
  "Structural Works",
];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  const handleDiscussProject = () => {
    setSelectedProject(null);
    const contactEl = document.getElementById("contact");
    contactEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="projects" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-action-orange">
              <span className="h-0.5 w-8 bg-action-orange" />
              <span>Featured Portfolio Showcase</span>
            </div>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-navy-900 sm:text-4xl">
              Representative Engineering &amp; Construction Works
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Explore representative commercial, residential, civil
              infrastructure, and structural steelwork capabilities tailored to
              Lagos, Abeokuta, and Ijebu development corridors.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-concrete px-3.5 py-2 text-xs text-slate-600">
            <Info className="h-4 w-4 shrink-0 text-structural-blue" />
            <span>
              Representative capability gallery &mdash; click any project for
              technical scope
            </span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by sector"
          className="mt-8 flex flex-wrap gap-2 border-b border-slate-200 pb-6"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "rounded-md px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-action-orange",
                  isActive
                    ? "bg-action-orange text-white shadow-sm shadow-action-orange/25"
                    : "bg-concrete text-slate-700 hover:bg-slate-200/70 hover:text-navy-900"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 6-Card Portfolio Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View technical details for ${project.title}`}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-structural-blue/40 hover:shadow-xl hover:shadow-navy-900/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-action-orange"
              >
                {/* Project Image with Hover Zoom */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-900">
                  <Image
                    src={project.image}
                    alt={`${project.title} — ${project.location}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/15 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between gap-2">
                    <span className="rounded bg-navy-900/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-xs">
                      {project.category}
                    </span>
                    {project.isRepresentative && (
                      <span className="rounded bg-white/90 px-2 py-1 text-[10px] font-bold text-navy-900 backdrop-blur-xs">
                        Representative Work
                      </span>
                    )}
                  </div>

                  {/* Location Tag */}
                  <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                      <MapPin className="h-3.5 w-3.5 text-safety-orange" />
                      {project.region} &bull; {project.location}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-heading text-lg font-extrabold leading-snug text-navy-900 transition-colors group-hover:text-structural-blue">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-xs font-semibold text-action-orange">
                      {project.scope}
                    </p>
                    <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-bold text-navy-900">
                    <span className="text-slate-500">
                      Est. Duration: {project.duration}
                    </span>
                    <span className="inline-flex items-center gap-1 text-structural-blue transition-colors group-hover:text-action-orange">
                      <span>Project Brief</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-navy-950/75 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
            >
              {/* Modal Image Header */}
              <div className="relative aspect-[16/9] w-full bg-navy-900">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent" />

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-950/75 text-white backdrop-blur-sm transition-colors hover:bg-action-orange"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="absolute right-6 bottom-5 left-6 text-white">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-action-orange px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider">
                      {selectedProject.category}
                    </span>
                    {selectedProject.isRepresentative && (
                      <span className="rounded bg-white/20 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm">
                        Representative Capability Showcase
                      </span>
                    )}
                  </div>
                  <h3
                    id="project-modal-title"
                    className="mt-2.5 font-heading text-2xl font-extrabold sm:text-3xl"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              {/* Modal Details Body */}
              <div className="p-6 sm:p-8">
                <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-concrete p-4 sm:grid-cols-3">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-action-orange" />
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Location
                      </div>
                      <div className="mt-0.5 text-xs font-bold text-navy-900">
                        {selectedProject.location}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-action-orange" />
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Typical Timeline
                      </div>
                      <div className="mt-0.5 text-xs font-bold text-navy-900">
                        {selectedProject.duration}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Layers className="mt-0.5 h-4 w-4 shrink-0 text-action-orange" />
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Structural System
                      </div>
                      <div className="mt-0.5 text-xs font-bold text-navy-900">
                        {selectedProject.structuralSystem}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="flex items-center gap-2 font-heading text-sm font-extrabold uppercase tracking-wider text-navy-900">
                    <Building2 className="h-4 w-4 text-structural-blue" />
                    Scope: {selectedProject.scope}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {selectedProject.summary}
                  </p>
                </div>

                <div className="mt-6">
                  <h4 className="font-heading text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Key Engineering Deliverables
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selectedProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-action-orange" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-col justify-end gap-3 border-t border-slate-200 pt-5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    Close Preview
                  </button>
                  <button
                    type="button"
                    onClick={handleDiscussProject}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-action-orange px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-safety-orange"
                  >
                    <span>Contact Us About This Scope</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
