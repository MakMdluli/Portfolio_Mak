import { motion } from 'framer-motion';
import { FiTrendingUp, FiBook, FiTarget, FiUsers, FiCode, FiZap } from 'react-icons/fi';

const learningItems = [
  {
    icon: <FiCode size={20} />,
    title: 'Python & Web Development',
    description: 'Deepening my proficiency in Python and modern web development frameworks to build more robust applications.',
  },
  {
    icon: <FiBook size={20} />,
    title: 'Software Engineering Practices',
    description: 'Exploring clean code principles, testing methodologies, version control workflows, and collaborative development practices.',
  },
  {
    icon: <FiTarget size={20} />,
    title: 'Practical Systems Design',
    description: 'Continuing to design and build real-world systems that solve genuine problems, with increasing complexity and polish.',
  },
  {
    icon: <FiUsers size={20} />,
    title: 'Collaborative Development',
    description: 'Seeking opportunities to contribute to team projects and learn from experienced developers through mentorship and pair programming.',
  },
];

const currentFocus = [
  'University group projects and assignments',
  'Building a stronger project portfolio',
  'Preparing for internship applications',
  'Exploring software engineering career paths',
];

export default function Learning() {
  return (
    <section className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/[0.02] to-transparent" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          {/* Section Header */}
          <div className="mb-16">
            <span className="text-accent-400 text-sm font-medium uppercase tracking-widest">06. Learning Journey</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-3 tracking-tight">
              Growing as a Developer
            </h2>
            <p className="text-dark-400 mt-4 max-w-xl">
              I believe that the best developers never stop learning. Here's what I'm
              currently focused on and where I'm headed.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-10">
            {/* Learning Areas */}
            <div className="lg:col-span-3 grid sm:grid-cols-2 gap-4">
              {learningItems.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group p-5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-accent-500/20 transition-all"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent-500/10 flex items-center justify-center text-accent-400 mb-4 group-hover:bg-accent-500/20 transition-colors">
                    {item.icon}
                  </div>
                  <h3 className="font-semibold mb-2 text-dark-100">{item.title}</h3>
                  <p className="text-dark-400 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>

            {/* Current Focus */}
            <div className="lg:col-span-2">
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                <div className="flex items-center gap-3 mb-6">
                  <FiZap className="text-accent-400" size={20} />
                  <h3 className="text-lg font-semibold">Currently Focused On</h3>
                </div>
                <div className="space-y-3">
                  {currentFocus.map((item, i) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <FiTrendingUp className="text-accent-400 mt-1 flex-shrink-0" size={14} />
                      <span className="text-sm text-dark-300">{item}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Quote */}
                <div className="mt-8 p-4 rounded-xl bg-gradient-to-br from-accent-500/5 to-purple-500/5 border border-accent-500/10">
                  <p className="text-sm text-dark-300 italic leading-relaxed">
                    "I am driven by curiosity and the desire to build technology
                    that makes a real difference. Every line of code is a step
                    toward becoming the developer I aspire to be."
                  </p>
                  <p className="text-xs text-dark-500 mt-2">— Andiswa M. Mdluli</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
