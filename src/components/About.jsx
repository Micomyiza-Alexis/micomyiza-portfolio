import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRightIcon,
  CodeBracketIcon,
  ServerIcon,
  CircleStackIcon,
  WrenchScrewdriverIcon,
} from '@heroicons/react/24/outline';
import { personalInfo } from '../data';

const toolkit = [
  {
    icon: CodeBracketIcon,
    title: 'Frontend',
    description: 'Responsive, accessible interfaces.',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    icon: ServerIcon,
    title: 'Backend',
    description: 'APIs and server-side logic.',
    skills: ['Node.js', 'Express', 'Python', 'PHP', 'REST APIs'],
  },
  {
    icon: CircleStackIcon,
    title: 'Database',
    description: 'Data models and reliable storage.',
    skills: ['PostgreSQL', 'Supabase', 'SQL', 'Prisma'],
  },
  {
    icon: WrenchScrewdriverIcon,
    title: 'Tools',
    description: 'How I design, test and ship.',
    skills: ['Git', 'GitHub', 'Figma', 'VS Code', 'Vercel'],
  },
];

const approach = [
  {
    title: 'Understand',
    text: 'I start with the problem, the people using the product, and what it has to accomplish.',
  },
  {
    title: 'Build',
    text: 'I turn that into clean interfaces, reliable APIs and code that is easy to maintain.',
  },
  {
    title: 'Improve',
    text: 'I test, debug and refine until the product feels right, then keep improving it.',
  },
];

const values = [
  'Clean, maintainable code',
  'Responsive and accessible interfaces',
  'Reliable backend systems and APIs',
  'Continuous learning',
];

const About = () => {
  const reduce = useReducedMotion();

  // Reveal each major block once as it scrolls in; disabled for reduced motion
  const reveal = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-60px' },
        transition: { duration: 0.6, ease: 'easeOut' },
      };

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#05070b] py-24 text-white sm:py-32"
    >
      {/* Same blue/violet light as the hero particles, kept very faint */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-24 top-20 h-80 w-80 rounded-full bg-blue-600/[0.06] blur-[130px]" />
        <div className="absolute -right-24 bottom-32 h-96 w-96 rounded-full bg-violet-600/[0.06] blur-[150px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Story */}
        <motion.div
          {...reveal}
          className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20"
        >
          <div className="mx-auto w-full max-w-sm lg:mx-0 lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] p-1.5">
              {personalInfo.profilePicture ? (
                <img
                  src={personalInfo.profilePicture}
                  alt={personalInfo.name}
                  loading="lazy"
                  className="aspect-[4/5] w-full rounded-lg object-cover"
                />
              ) : (
                <div className="flex aspect-[4/5] w-full items-center justify-center rounded-lg bg-white/[0.04] text-5xl font-semibold text-gray-600">
                  {personalInfo.name?.[0]}
                </div>
              )}
            </div>
            <p className="mt-4 text-sm text-gray-500">
              {personalInfo.name}, full-stack developer
            </p>
          </div>

          <div>
            <h2 className="max-w-2xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              I build web products that solve real problems.
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-300">
              I'm a full-stack developer focused on practical, scalable web
              applications, from the interface people use to the APIs and
              databases behind it.
            </p>

            <div className="mt-6 max-w-xl space-y-5 text-base leading-8 text-gray-400">
              <p>
                I got into technology out of curiosity about how websites and
                applications actually work. That curiosity turned into a habit
                of building things.
              </p>
              <p>
                Today I work across the frontend and backend, pairing
                thoughtful interfaces with dependable systems. I enjoy the
                parts users never see: APIs, databases and the problems that
                don't show up on screen.
              </p>
            </div>

            <ul className="mt-8 max-w-xl divide-y divide-white/10 border-y border-white/10">
              {values.map((item) => (
                <li key={item} className="py-3 text-sm text-gray-300">
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
              >
                View projects
                <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center rounded-lg border border-white/15 bg-white/[0.04] px-6 py-3 font-semibold text-gray-100 transition-colors hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                Contact me
              </a>
            </div>
          </div>
        </motion.div>

        {/* How I work: a real sequence, so it keeps its numbers */}
        <motion.div {...reveal} className="mt-28 sm:mt-36">
          <h3 className="text-3xl font-semibold tracking-tight">
            How I work
          </h3>
          <p className="mt-3 max-w-xl text-gray-400">
            Three steps, repeated on every project.
          </p>

          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {approach.map((step, i) => (
              <li key={step.title} className="relative md:pt-10">
                {/* Timeline rail */}
                <span
                  className="absolute left-0 top-0 hidden h-px w-full bg-white/10 md:block"
                  aria-hidden="true"
                />
                <span
                  className="absolute left-0 top-[-4px] hidden h-2 w-2 rounded-full bg-blue-400 md:block"
                  aria-hidden="true"
                />
                <p className="text-sm font-medium text-blue-300">Step {i + 1}</p>
                <h4 className="mt-2 text-xl font-semibold">{step.title}</h4>
                <p className="mt-3 max-w-sm text-sm leading-7 text-gray-400">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </motion.div>

        {/* Toolkit: rows, echoing the stack strip in the hero */}
        <motion.div {...reveal} className="mt-28 sm:mt-36">
          <h3 className="text-3xl font-semibold tracking-tight">Toolkit</h3>
          <p className="mt-3 max-w-xl text-gray-400">
            The technologies I use day to day.
          </p>

          <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {toolkit.map(({ icon: Icon, title, description, skills }) => (
              <div
                key={title}
                className="grid gap-4 py-7 md:grid-cols-[minmax(0,17rem)_1fr] md:gap-10"
              >
                <div className="flex items-start gap-3">
                  <Icon
                    className="mt-0.5 h-5 w-5 shrink-0 text-blue-300"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="font-medium text-gray-100">{title}</h4>
                    <p className="mt-1 text-sm text-gray-500">{description}</p>
                  </div>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-gray-300"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;