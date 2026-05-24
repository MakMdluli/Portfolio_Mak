import { motion } from 'framer-motion';
import { FiBookOpen, FiCalendar, FiMapPin, FiAward } from 'react-icons/fi';

const courses = [
  'Data Structures & Algorithms',
  'Database Systems',
  'Software Engineering',
  'Web Development',
  'Systems Analysis & Design',
  'Computer Networks',
];

export default function Education() {
  return (
    <section id="education" className="py-24 sm:py-32 relative">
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
            <span className="text-accent-400 text-sm font-medium uppercase tracking-widest">04. Education</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-3 tracking-tight">
              Academic Background
            </h2>
          </div>

          <div className="grid lg:grid-cols-5 gap-10">
            {/* Education Timeline Card */}
            <div className="lg:col-span-3">
              <div className="relative p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/5">
                {/* Timeline line */}
                <div className="absolute left-8 top-8 bottom-8 w-px bg-white/10 hidden sm:block" />

                <div className="flex gap-4 sm:gap-6">
                  {/* Timeline dot */}
                  <div className="hidden sm:flex flex-col items-center">
                    <div className="w-4 h-4 rounded-full bg-accent-500 ring-4 ring-dark-950 z-10 flex-shrink-0" />
                  </div>

                  <div className="flex-1">
                    {/* Institution icon */}
                    <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center mb-4">
                      <FiBookOpen className="text-accent-400" size={22} />
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-medium mb-3">
                      <FiCalendar size={12} />
                      2022 – Present
                    </span>

                    <h3 className="text-xl font-bold mb-1">
                      Bachelor of Science in Computer Science
                    </h3>
                    <p className="text-accent-400 font-medium mb-3">
                      Eswatini Medical Christian University
                    </p>
                    <p className="text-dark-400 text-sm leading-relaxed">
                      Currently pursuing a comprehensive degree in Computer Science, building
                      strong foundations in programming, systems design, database management,
                      and software engineering principles.
                    </p>

                    <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/5">
                      <FiAward size={14} className="text-yellow-500" />
                      <span className="text-sm text-dark-300">Expected Graduation: 2026</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Coursework */}
            <div className="lg:col-span-2">
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                <h3 className="text-lg font-semibold mb-6">Relevant Coursework</h3>
                <div className="space-y-3">
                  {courses.map((course, i) => (
                    <motion.div
                      key={course}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors"
                    >
                      <div className="w-2 h-2 rounded-full bg-accent-400 flex-shrink-0" />
                      <span className="text-sm text-dark-300">{course}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="mt-6 p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                <div className="flex items-center gap-2 mb-3">
                  <FiMapPin size={16} className="text-dark-400" />
                  <span className="text-sm font-medium text-dark-200">Location</span>
                </div>
                <p className="text-dark-400 text-sm">
                  Eswatini Medical Christian University, Eswatini
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
