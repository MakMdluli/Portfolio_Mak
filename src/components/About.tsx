import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          {/* Section Header */}
          <div className="mb-16">
            <span className="text-accent-400 text-sm font-medium uppercase tracking-widest">01. About Me</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-3 tracking-tight">
              Get to know me
            </h2>
          </div>

          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
            {/* Left - Bio */}
            <div className="lg:col-span-3 space-y-6">
              <p className="text-dark-300 text-lg leading-relaxed">
                I am a Computer Science student at{' '}
                <span className="text-dark-100 font-medium">Eswatini Medical Christian University</span>{' '}
                with a growing passion for software engineering and technology-driven problem solving.
                I enjoy designing and developing systems that address real-world challenges while
                continuously improving my technical and collaborative skills.
              </p>
              <p className="text-dark-400 leading-relaxed">
                Currently pursuing my Bachelor of Science in Computer Science, I have developed a
                strong foundation in programming, database management, and web development. Through
                coursework and personal projects, I have gained hands-on experience building practical
                software systems — from loan management platforms to AI-inspired recruitment tools.
              </p>
              <p className="text-dark-400 leading-relaxed">
                I am actively seeking internship opportunities and entry-level software development
                roles where I can contribute, learn, and grow as a developer. I believe in the power
                of technology to solve meaningful problems and am committed to continuous learning
                and professional growth.
              </p>

              {/* Quick facts */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
                {[
                  { label: 'Location', value: 'Mbabane, Eswatini' },
                  { label: 'Education', value: 'BSc Computer Science' },
                  { label: 'Graduating', value: '2026' },
                ].map((item) => (
                  <div key={item.label} className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                    <span className="text-xs text-dark-500 uppercase tracking-wider">{item.label}</span>
                    <p className="text-dark-200 font-medium mt-1 text-sm">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Interests & approach */}
            <div className="lg:col-span-2 space-y-6">
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-accent-500/10 flex items-center justify-center text-accent-400 text-sm">🎯</span>
                  My Focus
                </h3>
                <ul className="space-y-3">
                  {[
                    'Software Development',
                    'Web Technologies',
                    'Systems Design',
                    'Database Management',
                    'Problem Solving',
                    'Continuous Learning',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-dark-400 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-400 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400 text-sm">💡</span>
                  What Drives Me
                </h3>
                <p className="text-dark-400 text-sm leading-relaxed">
                  I'm motivated by the opportunity to build technology that makes a tangible
                  difference. Every project I undertake is a chance to learn something new and
                  push my abilities further. I thrive in collaborative environments where I can
                  contribute while learning from more experienced developers.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
