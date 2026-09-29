import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowTopRightOnSquareIcon,
  ArrowRightIcon,
  CodeBracketIcon,
  ChevronDownIcon,
} from '@heroicons/react/24/outline';
import { projects } from '../data';

// Hero palette: each category gets one color, used for its glow and accents
const SHOWN = ['ogera', 'sybella', 'safaritix'];

const PALETTE = ['#5b8dff', '#22d3ee', '#a78bfa', '#2dd4bf'];

const getHostname = (url) => {
  try {
    return new URL(url).hostname.replace('www.', '');
  } catch {
    return null;
  }
};

const getInitials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

/* Framed preview with a soft glow in the project's color.
   Uses the real image if there is one, otherwise a generated tile. */
const Preview = ({ project, color }) => {
  const hostname = project.demo ? getHostname(project.demo) : null;

  return (
    <div className="relative">
      <div
        className="pointer-events-none absolute -inset-6 rounded-[2rem] opacity-25 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
        style={{ backgroundColor: color }}
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0f16] shadow-2xl shadow-black/40">
        <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.03] px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          {hostname && (
            <span className="ml-3 truncate rounded-md bg-white/[0.04] px-3 py-0.5 text-[11px] text-gray-500">
              {hostname}
            </span>
          )}
        </div>

        <div className="aspect-[16/10] w-full overflow-hidden">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.name} preview`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          ) : (
            <div
              className="flex h-full w-full items-center justify-center"
              style={{
                background: `radial-gradient(circle at 30% 25%, ${color}40, transparent 65%)`,
              }}
            >
              <span
                className="text-6xl font-semibold tracking-tight"
                style={{ color: `${color}99` }}
              >
                {getInitials(project.name)}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const DetailList = ({ title, items, color }) =>
  items?.length ? (
    <div>
      <h5 className="text-sm font-medium text-gray-100">{title}</h5>
      <ul className="mt-2 space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3 text-sm leading-6 text-gray-400">
            <span
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
              style={{ backgroundColor: color }}
              aria-hidden="true"
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  ) : null;

const ProjectRow = ({ project, color, flip, featured, reveal }) => {
  const [open, setOpen] = useState(false);
  const panelId = `case-${project.id ?? project.name}`.replace(/\s+/g, '-');
  const hasDetails =
    project.problemStatement ||
    project.solution ||
    project.contribution?.length ||
    project.results?.length;

  return (
    <motion.article
      {...reveal}
      className="group grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
    >
      <div className={flip ? 'lg:order-2' : ''}>
        <Preview project={project} color={color} />
      </div>

      <div className={flip ? 'lg:order-1' : ''}>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          {project.category && (
            <span className="font-medium" style={{ color }}>
              {project.category}
            </span>
          )}
          {featured && (
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-xs text-gray-300">
              Featured
            </span>
          )}
          {project.status && <span className="text-gray-500">{project.status}</span>}
        </p>

        <h3 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          {project.name}
        </h3>

        {project.role && <p className="mt-1 text-sm text-gray-500">{project.role}</p>}

        <p className="mt-5 max-w-xl text-base leading-8 text-gray-300">
          {project.description || project.solution}
        </p>

        {project.tech?.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li
                key={t}
                className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-sm text-gray-300"
              >
                {t}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-[#05070b] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              style={{ backgroundColor: color }}
            >
              Live demo
              <ArrowTopRightOnSquareIcon className="h-4 w-4" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-gray-100 transition-colors hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              <CodeBracketIcon className="h-4 w-4" />
              Source code
            </a>
          )}
          {hasDetails && (
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={panelId}
              className="inline-flex items-center gap-1.5 px-2 py-2.5 text-sm font-medium text-gray-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              {open ? 'Hide case study' : 'Read case study'}
              <ChevronDownIcon
                className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`}
              />
            </button>
          )}
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={panelId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="mt-8 space-y-6 border-l border-white/10 pl-6">
                {project.problemStatement && (
                  <div>
                    <h5 className="text-sm font-medium text-gray-100">The problem</h5>
                    <p className="mt-2 text-sm leading-6 text-gray-400">
                      {project.problemStatement}
                    </p>
                  </div>
                )}
                {project.solution && (
                  <div>
                    <h5 className="text-sm font-medium text-gray-100">The solution</h5>
                    <p className="mt-2 text-sm leading-6 text-gray-400">{project.solution}</p>
                  </div>
                )}
                <DetailList title="What I did" items={project.contribution} color={color} />
                <DetailList title="Results" items={project.results} color={color} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  const reduce = useReducedMotion();
  // Only these projects are shown, in this order (matched against project.name)
  const data = useMemo(() => {
    const all = projects || [];
    return SHOWN.map((key) =>
      all.find((p) => p.name?.toLowerCase().includes(key))
    ).filter(Boolean);
  }, []);
  const [active, setActive] = useState('all');

  // Categories come from the data; colors are stable per category
  const categories = useMemo(() => {
    const seen = [];
    data.forEach((p) => p.category && !seen.includes(p.category) && seen.push(p.category));
    return seen;
  }, [data]);

  const colorFor = (project) => {
    const i = categories.indexOf(project.category);
    return PALETTE[(i < 0 ? 0 : i) % PALETTE.length];
  };

  // Order follows SHOWN, so Ogera leads
  const ordered = data;

  const visible = ordered.filter((p) => active === 'all' || p.category === active);
  const leadId = ordered[0]?.id ?? ordered[0]?.name;

  const reveal = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-80px' },
        transition: { duration: 0.6, ease: 'easeOut' },
      };

  const swap = reduce
    ? {}
    : {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.2 },
      };

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#05070b] py-24 text-white sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div {...reveal} className="max-w-2xl">
          <h2 className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            Things I&apos;ve built
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-300">
            Real applications and backend systems, built to solve practical
            problems.
          </p>
        </motion.div>

        {categories.length > 1 && (
          <div
            role="group"
            aria-label="Filter projects by category"
            className="mt-10 flex gap-2 overflow-x-auto pb-1"
          >
            {['all', ...categories].map((c) => {
              const isActive = active === c;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(c)}
                  className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 ${
                    isActive
                      ? 'border-white/20 bg-white/[0.09] text-white'
                      : 'border-white/10 text-gray-400 hover:bg-white/[0.04] hover:text-gray-200'
                  }`}
                >
                  {c === 'all' ? 'All projects' : c}
                </button>
              );
            })}
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div key={active} {...swap} className="mt-16 space-y-24 sm:space-y-32">
            {visible.map((project, i) => (
              <ProjectRow
                key={project.id ?? project.name}
                project={project}
                color={colorFor(project)}
                flip={i % 2 === 1}
                featured={(project.id ?? project.name) === leadId}
                reveal={reveal}
              />
            ))}

            {visible.length === 0 && (
              <p className="text-gray-500">No projects in this category yet.</p>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-28 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-10 sm:flex-row sm:items-center">
          <h3 className="text-2xl font-semibold tracking-tight">
            Have an idea worth building?
          </h3>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
          >
            Work with me
            <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;