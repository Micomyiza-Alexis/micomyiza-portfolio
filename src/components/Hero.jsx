import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRightIcon,
  CodeBracketIcon,
  ServerIcon,
  ArrowPathRoundedSquareIcon,
  CircleStackIcon,
  ChevronDownIcon,
  DocumentArrowDownIcon,
} from '@heroicons/react/24/outline';

import ParticleBackground from './ParticleBackground';
import { personalInfo } from '../data';

const STACK = [
  { label: 'Frontend', tech: 'React, Next.js, TypeScript', icon: CodeBracketIcon },
  { label: 'API', tech: 'REST, authentication', icon: ArrowPathRoundedSquareIcon },
  { label: 'Backend', tech: 'Node.js, Express', icon: ServerIcon },
  { label: 'Database', tech: 'PostgreSQL, Prisma', icon: CircleStackIcon },
];

const Hero = () => {
  const reduce = useReducedMotion();

  // One orchestrated entrance; skipped entirely for reduced-motion users
  const fade = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: 'easeOut' },
        };

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col overflow-hidden bg-[#05070b] text-white"
    >
      <ParticleBackground />

      {/* Light readability wash on the left only, so the particles stay clearly visible */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(90deg, rgba(5,7,11,0.85) 0%, rgba(5,7,11,0.55) 35%, rgba(5,7,11,0) 62%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-t from-[#05070b] to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pb-40 pt-28 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <motion.p
            {...fade(0)}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-sm text-gray-300 backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Available for freelance projects
          </motion.p>

          <motion.h1
            {...fade(0.08)}
            className="mt-7 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
          >
            {personalInfo.name}
          </motion.h1>

          <motion.p
            {...fade(0.16)}
            className="mt-3 text-xl font-medium text-blue-300 sm:text-2xl"
          >
            Full-stack developer
          </motion.p>

          <motion.p
            {...fade(0.24)}
            className="mt-6 max-w-xl text-base leading-8 text-gray-300 sm:text-lg"
          >
            I build complete web applications, from the interface people use to
            the API, server logic and database behind it. Clean, tested and
            ready for production.
          </motion.p>

          <motion.div {...fade(0.32)} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
            >
              View projects
              <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center rounded-lg border border-white/15 bg-white/[0.04] px-6 py-3 font-semibold text-gray-100 backdrop-blur-sm transition-colors hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              Contact me
            </a>

            {personalInfo.resumeUrl && (
              <a
                href={personalInfo.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-medium text-gray-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <DocumentArrowDownIcon className="h-4 w-4" />
                Download CV
              </a>
            )}
          </motion.div>

          <motion.div {...fade(0.4)} className="mt-9 flex flex-wrap items-center gap-4 text-sm">
            {personalInfo.github && (
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 transition-colors hover:text-white"
              >
                GitHub
              </a>
            )}
            {personalInfo.linkedin && (
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 transition-colors hover:text-white"
              >
                LinkedIn
              </a>
            )}
            {personalInfo.email && (
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-gray-400 transition-colors hover:text-white"
              >
                {personalInfo.email}
              </a>
            )}
          </motion.div>
        </div>
      </div>

      {/* Stack strip: replaces the animated pipeline card so the particles are the one focal point */}
      <motion.div
        {...fade(0.5)}
        className="absolute inset-x-0 bottom-0 z-10 border-t border-white/[0.08] bg-[#05070b]/70 backdrop-blur-md"
      >
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-4 px-5 py-5 sm:px-8 md:grid-cols-4 lg:px-10">
          {STACK.map(({ label, tech, icon: Icon }) => (
            <li key={label} className="flex items-center gap-3">
              <Icon className="h-5 w-5 shrink-0 text-blue-300" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-sm font-medium text-gray-100">{label}</p>
                <p className="truncate text-xs text-gray-500">{tech}</p>
              </div>
            </li>
          ))}
        </ul>
      </motion.div>

      <a
        href="#projects"
        aria-label="Scroll to projects"
        className="absolute bottom-28 left-1/2 z-10 hidden -translate-x-1/2 text-gray-500 transition-colors hover:text-gray-200 lg:block"
      >
        <ChevronDownIcon className={`h-5 w-5 ${reduce ? '' : 'animate-bounce'}`} />
      </a>
    </section>
  );
};

export default Hero;