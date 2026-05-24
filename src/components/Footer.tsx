import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiHeart, FiArrowUp } from 'react-icons/fi';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col items-center gap-8">
          {/* Back to top */}
          <motion.button
            whileHover={{ y: -3 }}
            onClick={scrollToTop}
            className="w-12 h-12 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-dark-400 hover:text-white hover:border-white/20 transition-all"
            aria-label="Back to top"
          >
            <FiArrowUp size={18} />
          </motion.button>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-dark-400 hover:text-white hover:bg-white/10 transition-all"
              aria-label="GitHub"
            >
              <FiGithub size={18} />
            </a>
            <a
              href="https://linkedin.com/in/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-dark-400 hover:text-white hover:bg-white/10 transition-all"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={18} />
            </a>
            <a
              href="mailto:andiswamdluli421@gmail.com"
              className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-dark-400 hover:text-white hover:bg-white/10 transition-all"
              aria-label="Email"
            >
              <FiMail size={18} />
            </a>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-white/5" />

          {/* Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-2 text-center">
            <p className="text-sm text-dark-500">
              © {new Date().getFullYear()} Andiswa Makhosini Mdluli. All rights reserved.
            </p>
            <span className="text-dark-600 hidden sm:inline">•</span>
            <p className="text-sm text-dark-500 flex items-center gap-1">
              Built with <FiHeart size={12} className="text-red-400" /> using React &amp; Tailwind CSS
            </p>
          </div>

          {/* Status */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/5 border border-green-500/10">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-green-400">Open to opportunities</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
