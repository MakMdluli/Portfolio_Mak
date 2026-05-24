import { motion } from 'framer-motion';

const activities = [
  {
    icon: '🥋',
    title: 'Karate',
    description: 'Practicing karate has taught me discipline, focus, and the value of consistent effort — qualities that carry over into my approach to learning and development.',
    traits: ['Discipline', 'Focus', 'Perseverance'],
  },
  {
    icon: '🏃',
    title: 'Long-Distance Running',
    description: 'Long-distance running builds mental resilience and patience. It teaches you that progress comes from consistent effort over time — much like learning to code.',
    traits: ['Resilience', 'Goal Setting', 'Endurance'],
  },
];

export default function Extracurricular() {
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
            <span className="text-accent-400 text-sm font-medium uppercase tracking-widest">07. Beyond Code</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-3 tracking-tight">
              Extracurricular &amp; Personality
            </h2>
            <p className="text-dark-400 mt-4 max-w-xl">
              I believe that who you are outside of work shapes how you approach it.
              These activities keep me grounded and focused.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {activities.map((activity, i) => (
              <motion.div
                key={activity.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/5 group hover:border-white/10 transition-all"
              >
                <span className="text-4xl mb-4 block">{activity.icon}</span>
                <h3 className="text-xl font-bold mb-3">{activity.title}</h3>
                <p className="text-dark-400 text-sm leading-relaxed mb-5">{activity.description}</p>
                <div className="flex flex-wrap gap-2">
                  {activity.traits.map((trait) => (
                    <span
                      key={trait}
                      className="px-3 py-1 text-xs rounded-full bg-white/5 text-dark-300 border border-white/5"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
