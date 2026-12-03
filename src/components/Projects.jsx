import { useMemo, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { HiArrowRight, HiArrowUpRight } from "react-icons/hi2";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  SOCIAL_PROFILES,
  TOP_PROJECTS,
} from "../constants";
import Reveal from "./Reveal";
import Tilt from "./Tilt";

const rank = (project) => {
  const i = TOP_PROJECTS.indexOf(project.title);
  return i === -1 ? TOP_PROJECTS.length : i;
};
// Stable sort: top picks first in their listed order, everything else keeps its place.
const ORDERED = [...PROJECTS].sort((a, b) => rank(a) - rank(b));

/** Deterministic hue per project so covers stay stable across renders. */
const hueOf = (title) =>
  [...title].reduce((acc, char) => (acc * 31 + char.charCodeAt(0)) % 360, 7);

const initialsOf = (title) =>
  title
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

const ProjectCard = ({ project, featured }) => {
  const hue = hueOf(project.title);

  return (
    <Tilt
      as="article"
      max={featured ? 7 : 9}
      scale={1.02}
      className="h-full"
    >
      <div
        className={`glass flex h-full flex-col overflow-hidden rounded-2xl ${
          featured ? "lg:flex-row" : ""
        }`}
      >
        <div
          className={`relative overflow-hidden ${
            featured
              ? "h-44 sm:h-64 lg:h-auto lg:w-[55%] lg:shrink-0"
              : "h-40 sm:h-44"
          }`}
          style={{
            background: `linear-gradient(135deg, hsl(${hue} 70% 22%), hsl(${
              (hue + 55) % 360
            } 65% 12%))`,
          }}
        >
          {project.video ? (
            <video
              src={project.video}
              poster={project.image}
              aria-label={`${project.title} — ${project.role} demo`}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            />
          ) : project.image ? (
            <img
              src={project.image}
              alt={`${project.title} — ${project.role} screenshot`}
              width="800"
              height="500"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <span
              className="depth-2 absolute inset-0 flex select-none items-center justify-center text-5xl font-bold tracking-tight text-white/20"
              aria-hidden
            >
              {initialsOf(project.title)}
            </span>
          )}
          <div
            className={`pointer-events-none absolute inset-0 ${
              featured
                ? "bg-gradient-to-t from-neutral-950/60 to-transparent lg:bg-gradient-to-r"
                : "bg-gradient-to-t from-neutral-950/85 via-neutral-950/10 to-transparent"
            }`}
            aria-hidden
          />
          <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-wider text-neutral-200 backdrop-blur">
            {project.category}
          </span>
        </div>

        <div
          className={`flex flex-1 flex-col p-5 ${
            featured ? "lg:justify-center lg:p-8" : ""
          }`}
        >
          <div className="depth-1 flex flex-1 flex-col">
            <h3
              className={`font-semibold text-neutral-100 ${
                featured ? "text-xl sm:text-2xl" : "text-lg"
              }`}
            >
              {project.title}
            </h3>
            <p className="mb-3 mt-1 text-xs font-medium uppercase tracking-wider text-purple-300">
              {project.role}
              {project.year ? ` · ${project.year}` : ""}
            </p>
            <p className="mb-4 flex-1 text-sm leading-relaxed text-neutral-400">
              {project.description}
            </p>

            <ul className="mb-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-white/5 bg-white/[0.03] px-2 py-1 text-[0.7rem] text-neutral-300"
                >
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap gap-3">
              {project.caseStudy ? (
                <a
                  href={project.caseStudy}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 px-4 py-2 text-xs font-semibold text-neutral-950 transition hover:brightness-110"
                >
                  Read case study <HiArrowRight />
                </a>
              ) : null}
              {project.live ? (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-neutral-900 transition hover:bg-white"
                >
                  Live demo <HiArrowUpRight />
                </a>
              ) : null}
              {project.code ? (
                <a
                  href={project.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-neutral-200 transition hover:border-white/35 hover:bg-white/5"
                >
                  <FaGithub /> Code
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </Tilt>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const matching = useMemo(
    () =>
      filter === "All"
        ? ORDERED
        : ORDERED.filter((project) => project.category === filter),
    [filter]
  );
  // A category filter is already a short list; only "All" is trimmed.
  const trimmed = filter === "All" && !showAll;
  const visible = trimmed ? matching.slice(0, TOP_PROJECTS.length) : matching;

  return (
    <section
      id="projects"
      className="scroll-mt-24 border-b border-neutral-900 pb-20"
    >
      <h2 className="mb-4 mt-14 text-center text-3xl font-light tracking-tight sm:mt-20 sm:text-4xl">
        Selected <span className="text-neutral-400">Projects</span>
      </h2>
      <p className="mx-auto mb-10 max-w-2xl text-center text-sm text-neutral-400">
        AI systems, computer-vision tooling and full-stack products — shipped and
        deployed.
      </p>

      <div className="mb-8 flex flex-wrap justify-center gap-2 sm:mb-10">
        {PROJECT_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setFilter(category)}
            aria-pressed={filter === category}
            className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
              filter === category
                ? "border-purple-400/40 bg-purple-500/20 text-purple-100"
                : "border-white/10 text-neutral-400 hover:border-white/25 hover:text-neutral-200"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {visible.map((project, index) => (
          <Reveal
            key={project.title}
            delayMs={Math.min(index, 6) * 50}
            className={
              project.featured && filter === "All"
                ? "sm:col-span-2 lg:col-span-3"
                : ""
            }
          >
            <ProjectCard
              project={project}
              featured={project.featured && filter === "All"}
            />
          </Reveal>
        ))}
      </div>

      {trimmed ? (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-neutral-200 transition hover:border-white/35 hover:bg-white/5"
          >
            Show all {PROJECTS.length} projects
          </button>
        </div>
      ) : null}

      <p className="mt-12 text-center text-sm text-neutral-400">
        More work and live demos on{" "}
        <a
          href={SOCIAL_PROFILES.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-purple-200 underline underline-offset-4"
        >
          github.com/1faadi
        </a>
        .
      </p>
    </section>
  );
};

export default Projects;
