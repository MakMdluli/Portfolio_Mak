import { motion } from 'framer-motion';
import { useState } from 'react';

const skillCategories = [
  {
    id: 'languages',
    label: 'Languages',
    icon: '⌨️',
    skills: ['Python', 'Java', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'frameworks',
    label: 'Frameworks & Libraries',
    icon: '🛠️',
    skills: ['Flask', 'Django', 'React.js', 'Bootstrap'],
  },
  {
    id: 'databases',
    label: 'Databases',
    icon: '🗄️',
    skills: ['MySQL', 'SQL Basics'],
  },
  {
    id: 'tools',
    label: 'Tools & Platforms',
    icon: '🔧',
    skills: ['Git & GitHub', 'Linux Basics', 'VS Code', 'Microsoft Office'],
  },
  {
    id: 'soft',
    label: 'Soft Skills',
    icon: '🤝',
    skills: [
      'Team Collaboration',
      'Communication',
      'Problem Solving',
      'Working Under Pressure',
      'Adaptability',
    ],
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 },
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('languages');

  const currentSkills = skillCategories.find((c) => c.id === activeCategory)?.skills ?? [];

  return (
    <section id="skills" className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-500/[0.02] to-transparent" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          {/* Section Header */}
          <div className="mb-16">
            <span className="text-accent-400 text-sm font-medium uppercase tracking-widest">02. Technical Skills</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-3 tracking-tight">
              Technologies I work with
            </h2>
            <p className="text-dark-400 mt-4 max-w-xl">
              A growing toolkit of programming languages, frameworks, and development tools
              that I use to build practical software solutions.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeCategory === cat.id
                    ? 'bg-accent-500 text-white shadow-lg shadow-accent-500/25'
                    : 'bg-white/5 text-dark-400 hover:bg-white/10 hover:text-dark-200'
                }`}
              >
                <span className="mr-1.5">{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>

          {/* Skills Grid */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            key={activeCategory}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3"
          >
            {currentSkills.map((skill) => (
              <motion.div
                key={skill}
                variants={item}
                className="group relative p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-accent-500/30 hover:bg-white/[0.04] transition-all cursor-default"
              >
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-accent-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative text-sm font-medium text-dark-300 group-hover:text-dark-100 transition-colors">
                  {skill}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
