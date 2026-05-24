import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiCode, FiDatabase, FiCpu } from 'react-icons/fi';

const projects = [
  {
    id: 1,
    title: 'Loan Management System',
    description:
      'An automated loan lifecycle management system developed to meet public pension institution requirements. The system streamlines loan applications, approval workflows, repayment tracking, and reporting.',
    highlight: 'Automated end-to-end loan processing for a public pension institution',
    technologies: ['HTML', 'Bootstrap', 'Flask', 'MySQL'],
    challenge:
      'Designing a comprehensive workflow that handles the entire loan lifecycle while ensuring data integrity and user-friendly interfaces for administrative staff.',
    lesson:
      'Deepened my understanding of database design, backend API development, and how to translate institutional requirements into functional software.',
    icon: <FiDatabase className="text-accent-400" />,
    color: 'from-accent-500/10 to-blue-500/10',
  },
  {
    id: 2,
    title: 'Soccer League Manager',
    description:
      'A comprehensive tournament and league management platform featuring automated fixture scheduling, team management, statistics tracking, and league standings with scheduling algorithms.',
    highlight: 'Algorithmic fixture scheduling and complete tournament management',
    technologies: ['React.js', 'Django', 'MySQL'],
    challenge:
      'Implementing a fair and efficient scheduling algorithm that avoids conflicts while accommodating team availability and venue constraints.',
    lesson:
      'Strengthened my algorithmic thinking and full-stack development skills, learning to manage complex data relationships in a sports context.',
    icon: <FiCpu className="text-green-400" />,
    color: 'from-green-500/10 to-emerald-500/10',
  },
  {
    id: 3,
    title: 'Cemetery Management System',
    description:
      'A large-scale plot management system capable of tracking approximately 50,000 cemetery plots with an interactive map interface for visualization and efficient data management.',
    highlight: 'Managing a database of ~50,000 cemetery plots with interactive map visualization',
    technologies: ['HTML', 'Django', 'MySQL'],
    challenge:
      'Handling and efficiently querying a large dataset of 50,000+ records while providing an intuitive geographic map interface for easy plot identification.',
    lesson:
      'Gained experience in large dataset handling, geographic information interaction, and optimizing database queries for performance.',
    icon: <FiDatabase className="text-purple-400" />,
    color: 'from-purple-500/10 to-violet-500/10',
  },
  {
    id: 4,
    title: 'Resume Parser Application',
    description:
      'A lightweight AI-inspired tool designed to reduce recruitment document screening time by automatically extracting skills, qualifications, and key information from uploaded resumes.',
    highlight: 'AI-inspired CV screening for faster recruitment document processing',
    technologies: ['HTML', 'Bootstrap', 'Python'],
    challenge:
      'Creating effective text extraction and pattern matching logic to accurately identify and categorize skills and qualifications from varied resume formats.',
    lesson:
      'Introduced me to concepts in text processing, pattern recognition, and how AI-inspired approaches can solve real business efficiency problems.',
    icon: <FiCode className="text-orange-400" />,
    color: 'from-orange-500/10 to-amber-500/10',
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative rounded-2xl bg-white/[0.02] border border-white/5 overflow-hidden card-hover"
    >
      {/* Screenshot Placeholder */}
      <div className={`relative h-48 bg-gradient-to-br ${project.color} flex items-center justify-center overflow-hidden`}>
        <div className="absolute inset-0 bg-dark-950/40" />
        <div className="relative flex flex-col items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center text-2xl">
            {project.icon}
          </div>
          <span className="text-sm text-dark-400 font-medium">Project Screenshot</span>
        </div>
        {/* Decorative dots */}
        <div className="absolute top-4 left-4 flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
        </div>
      </div>

      <div className="p-6">
        {/* Highlight */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/5 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-accent-400" />
          <span className="text-xs text-dark-300">{project.highlight}</span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold mb-3 group-hover:text-accent-400 transition-colors">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-dark-400 text-sm leading-relaxed mb-5">{project.description}</p>

        {/* Challenge & Lesson */}
        <div className="space-y-3 mb-5">
          <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
            <span className="text-xs text-dark-500 uppercase tracking-wider font-medium">Challenge</span>
            <p className="text-dark-400 text-xs mt-1 leading-relaxed">{project.challenge}</p>
          </div>
          <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
            <span className="text-xs text-dark-500 uppercase tracking-wider font-medium">What I Learned</span>
            <p className="text-dark-400 text-xs mt-1 leading-relaxed">{project.lesson}</p>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs rounded-md bg-white/5 text-dark-400 border border-white/5"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3">
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="inline-flex items-center gap-1.5 text-sm text-dark-400 hover:text-accent-400 transition-colors"
          >
            <FiGithub size={16} />
            Code
          </a>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="inline-flex items-center gap-1.5 text-sm text-dark-400 hover:text-accent-400 transition-colors"
          >
            <FiExternalLink size={16} />
            Live Demo
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-32 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          {/* Section Header */}
          <div className="mb-16">
            <span className="text-accent-400 text-sm font-medium uppercase tracking-widest">03. Featured Projects</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-3 tracking-tight">
              Things I've built
            </h2>
            <p className="text-dark-400 mt-4 max-w-xl">
              A selection of projects that demonstrate my growing ability to design,
              develop, and deploy practical software systems.
            </p>
          </div>

          {/* Project Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
