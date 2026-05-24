import { motion } from 'framer-motion';
import { useState, type FormEvent } from 'react';
import { FiMail, FiMapPin, FiGithub, FiLinkedin, FiSend, FiCheck, FiAlertCircle } from 'react-icons/fi';

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!form.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (form.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSending(true);
    // Simulate sending
    await new Promise((r) => setTimeout(r, 1500));
    setSending(false);
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-500/[0.02] to-transparent" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          {/* Section Header */}
          <div className="mb-16 text-center">
            <span className="text-accent-400 text-sm font-medium uppercase tracking-widest">08. Get in Touch</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-3 tracking-tight">
              Let's Connect
            </h2>
            <p className="text-dark-400 mt-4 max-w-lg mx-auto">
              I'm actively looking for internship opportunities and junior developer roles.
              Whether you have a position available or just want to chat about technology —
              I'd love to hear from you.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-10">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Cards */}
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                <h3 className="font-semibold mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <a
                    href="mailto:andiswamdluli421@gmail.com"
                    className="flex items-center gap-4 p-3 rounded-lg bg-white/[0.02] border border-white/5 hover:border-accent-500/20 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-accent-500/10 flex items-center justify-center text-accent-400 group-hover:bg-accent-500/20 transition-colors flex-shrink-0">
                      <FiMail size={18} />
                    </div>
                    <div>
                      <span className="text-xs text-dark-500 uppercase tracking-wider">Email</span>
                      <p className="text-sm text-dark-200 mt-0.5 break-all">andiswamdluli421@gmail.com</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 p-3 rounded-lg bg-white/[0.02] border border-white/5">
                    <div className="w-10 h-10 rounded-lg bg-accent-500/10 flex items-center justify-center text-accent-400 flex-shrink-0">
                      <FiMapPin size={18} />
                    </div>
                    <div>
                      <span className="text-xs text-dark-500 uppercase tracking-wider">Location</span>
                      <p className="text-sm text-dark-200 mt-0.5">Mbabane, Eswatini</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Socials */}
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
                <h3 className="font-semibold mb-4">Find Me Online</h3>
                <div className="space-y-3">
                  <a
                    href="https://github.com/yourusername"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/5 hover:border-accent-500/20 transition-all group"
                  >
                    <FiGithub size={18} className="text-dark-300 group-hover:text-white transition-colors" />
                    <span className="text-sm text-dark-300 group-hover:text-dark-100 transition-colors">GitHub</span>
                    <span className="text-xs text-dark-500 ml-auto">@yourusername</span>
                  </a>

                  <a
                    href="https://linkedin.com/in/yourprofile"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/5 hover:border-accent-500/20 transition-all group"
                  >
                    <FiLinkedin size={18} className="text-dark-300 group-hover:text-white transition-colors" />
                    <span className="text-sm text-dark-300 group-hover:text-dark-100 transition-colors">LinkedIn</span>
                    <span className="text-xs text-dark-500 ml-auto">/in/yourprofile</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/5">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mb-4">
                      <FiCheck size={28} className="text-green-400" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                    <p className="text-dark-400 text-sm">
                      Thank you for reaching out. I'll get back to you as soon as possible.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-dark-300 mb-2">
                        Full Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] border text-dark-100 placeholder-dark-600 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500 ${
                          errors.name ? 'border-red-500/50' : 'border-white/5'
                        }`}
                      />
                      {errors.name && (
                        <p className="flex items-center gap-1 mt-2 text-xs text-red-400">
                          <FiAlertCircle size={12} />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-dark-300 mb-2">
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] border text-dark-100 placeholder-dark-600 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500 ${
                          errors.email ? 'border-red-500/50' : 'border-white/5'
                        }`}
                      />
                      {errors.email && (
                        <p className="flex items-center gap-1 mt-2 text-xs text-red-400">
                          <FiAlertCircle size={12} />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-dark-300 mb-2">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell me about an opportunity or just say hello..."
                        rows={5}
                        className={`w-full px-4 py-3 rounded-xl bg-white/[0.03] border text-dark-100 placeholder-dark-600 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500 resize-none ${
                          errors.message ? 'border-red-500/50' : 'border-white/5'
                        }`}
                      />
                      {errors.message && (
                        <p className="flex items-center gap-1 mt-2 text-xs text-red-400">
                          <FiAlertCircle size={12} />
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={sending}
                      className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {sending ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <FiSend size={16} />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
