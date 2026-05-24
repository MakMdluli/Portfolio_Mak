import { motion } from 'framer-motion';
import { FiBriefcase, FiCalendar, FiMapPin, FiUsers, FiClock, FiShield } from 'react-icons/fi';

const transferableSkills = [
  { icon: <FiUsers size={16} />, label: 'Customer Service' },
  { icon: <FiUsers size={16} />, label: 'Teamwork & Collaboration' },
  { icon: <FiClock size={16} />, label: 'Time Management' },
  { icon: <FiShield size={16} />, label: 'Working Under Pressure' },
  { icon: <FiBriefcase size={16} />, label: 'Adaptability' },
];

export default function Experience() {
  return (
    <section className="py-24 sm:py-32 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          {/* Section Header */}
          <div className="mb-16">
            <span className="text-accent-400 text-sm font-medium uppercase tracking-widest">05. Experience</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-3 tracking-tight">
              Work Experience
            </h2>
          </div>

          <div className="max-w-3xl">
            <div className="relative p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/5">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4">
                    <FiBriefcase className="text-blue-400" size={22} />
                  </div>
                  <h3 className="text-xl font-bold">Deli Chef</h3>
                  <p className="text-accent-400 font-medium mt-1">Boxer Superstores</p>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 text-dark-300 text-xs">
                    <FiCalendar size={12} />
                    July 2022 – September 2022
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 text-dark-300 text-xs">
                    <FiMapPin size={12} />
                    Siteki, Eswatini
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-dark-400 text-sm leading-relaxed mb-6">
                During my time at Boxer Superstores, I developed strong interpersonal and
                professional skills that complement my technical education. This experience taught
                me the value of discipline, effective communication, and maintaining quality
                standards in fast-paced environments — qualities that directly translate to
                professional software development.
              </p>

              {/* Transferable Skills */}
              <div>
                <h4 className="text-sm font-semibold text-dark-200 mb-3 uppercase tracking-wider">
                  Transferable Skills Developed
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {transferableSkills.map((skill) => (
                    <div
                      key={skill.label}
                      className="flex items-center gap-2 p-3 rounded-lg bg-white/[0.02] border border-white/5"
                    >
                      <span className="text-accent-400 flex-shrink-0">{skill.icon}</span>
                      <span className="text-sm text-dark-400">{skill.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
