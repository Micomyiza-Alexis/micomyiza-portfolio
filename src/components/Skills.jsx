import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  CodeBracketIcon,
  ServerIcon,
  CircleStackIcon,
  WrenchScrewdriverIcon,
} from '@heroicons/react/24/outline';
import { skillsData } from '../data';

// Colors come from the hero palette (blue, violet, teal, cyan)
const CATEGORIES = [
  {
    key: 'frontend',
    title: 'Frontend',
    description: 'Interfaces that are responsive, accessible and easy to use.',
    icon: CodeBracketIcon,
    color: '#5b8dff',
  },
  {
    key: 'backend',
    title: 'Backend',
    description: 'APIs and server-side systems built for real applications.',
    icon: ServerIcon,
    color: '#a78bfa',
  },
  {
    key: 'database',
    title: 'Databases',
    description: 'Structured data, queries and application persistence.',
    icon: CircleStackIcon,
    color: '#2dd4bf',
  },
  {
    key: 'tools',
    title: 'Tools and platforms',
    description: 'What I use to build, test and ship projects.',
    icon: WrenchScrewdriverIcon,
    color: '#22d3ee',
  },
];

const levelTier = (level) => {
  if (level >= 90) return 'Expert';
  if (level >= 75) return 'Advanced';
  if (level >= 60) return 'Strong';
  if (level >= 40) return 'Intermediate';
  return 'Familiar';
};

const LevelBars = ({ level, color }) => {
  const filled = Math.max(1, Math.round(level / 20));
  return (
    <div className="flex items-center gap-1" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className="h-1 w-4 rounded-full"
          style={{ backgroundColor: i < filled ? color : 'rgba(255,255,255,0.1)' }}
        />
      ))}
    </div>
  );
};

const Skills = () => {
  const reduce = useReducedMotion();
  const [activeKey, setActiveKey] = useState(CATEGORIES[0].key);

  const active = CATEGORIES.find((c) => c.key === activeKey);
  const skills = skillsData?.[activeKey] || [];

  const reveal = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-60px' },
        transition: { duration: 0.6, ease: 'easeOut' },
      };

  const swap = reduce
    ? {}
    : {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.18 },
      };

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#05070b] py-24 text-white sm:py-32"
    >
      {/* Faint glow that follows the active category */}
      <div
        className="pointer-events-none absolute -left-24 top-1/3 h-96 w-96 rounded-full opacity-[0.07] blur-[140px] transition-colors duration-700"
        style={{ backgroundColor: active.color }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div {...reveal} className="max-w-2xl">
          <h2 className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            The stack behind my work
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-300">
            I work across the interface, the API and server layer, the
            database and the tools that ship it, not just the part you see in
            the browser.
          </p>
        </motion.div>

        <motion.div
          {...reveal}
          className="mt-14 grid gap-8 lg:grid-cols-[17rem_1fr] lg:gap-16"
        >
          {/* Categories */}
          <div
            role="tablist"
            aria-label="Skill categories"
            aria-orientation="vertical"
            className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {CATEGORIES.map(({ key, title, icon: Icon, color }) => {
              const isActive = key === activeKey;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  id={`tab-${key}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${key}`}
                  onClick={() => setActiveKey(key)}
                  className={`flex shrink-0 items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 ${
                    isActive
                      ? 'border-white/15 bg-white/[0.06] text-white'
                      : 'border-transparent text-gray-400 hover:bg-white/[0.03] hover:text-gray-200'
                  }`}
                >
                  <Icon
                    className="h-5 w-5 shrink-0"
                    style={{ color: isActive ? color : '#6b7280' }}
                    aria-hidden="true"
                  />
                  <span className="flex-1 whitespace-nowrap">{title}</span>
                  <span className="text-xs text-gray-500">
                    {(skillsData?.[key] || []).length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Skills */}
          <div
            role="tabpanel"
            id={`panel-${activeKey}`}
            aria-labelledby={`tab-${activeKey}`}
            className="min-w-0"
          >
            <AnimatePresence mode="wait">
              <motion.div key={activeKey} {...swap}>
                <p className="max-w-lg text-gray-400">{active.description}</p>

                <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
                  {skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="grid gap-x-8 gap-y-2 py-5 sm:grid-cols-[1fr_auto] sm:items-center"
                    >
                      <div className="min-w-0">
                        <h3 className="font-medium text-gray-100">{skill.name}</h3>
                        {skill.description && (
                          <p className="mt-1 max-w-xl text-sm leading-6 text-gray-500">
                            {skill.description}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:gap-2">
                        <span className="text-sm text-gray-300">
                          {levelTier(skill.level)}
                        </span>
                        <LevelBars level={skill.level} color={active.color} />
                      </div>
                    </li>
                  ))}
                </ul>

                {skills.length === 0 && (
                  <p className="mt-6 text-sm text-gray-500">
                    No skills listed in this category yet.
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-gray-500">
            Currently expanding my backend and API development skills.
          </p>
          <a
            href="#projects"
            className="text-sm font-semibold text-blue-300 transition-colors hover:text-blue-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
          >
            View projects
          </a>
        </div>
      </div>
    </section>
  );
};

export default Skills;