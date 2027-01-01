import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  ArrowRight,
  BookOpen,
  Mail,
  Phone,
  Linkedin,
  MapPin,
  Send,
  Loader2,
  Copy,
  Check,
  X,
  Github,
  Instagram,
} from 'lucide-react';
import { PROFILE, THOUGHTS } from '../data/portfolioData';
import PremiumCard from './PremiumCard';

export default function ThoughtsAndContact() {
  const [activePost, setActivePost] = useState(null);
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState({ message: '', type: 'success' });
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: '', type: 'success' }), 4200);
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      showToast('EmailJS configuration is missing in .env.', 'error');
      return;
    }

    setSending(true);
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: form.name,
          from_name: form.name,
          email: form.email,
          from_email: form.email,
          reply_to: form.email,
          subject: form.subject,
          title: form.subject,
          message: form.message,
          to_email: PROFILE.email,
        },
        { publicKey },
      );

      showToast('Message sent successfully! I will get back to you soon.', 'success');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      console.error('EmailJS error:', err);
      showToast('Could not send message. Please check your EmailJS settings or email directly.', 'error');
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      {/* BLOG / THOUGHTS SECTION */}
      <section id="blog" className="no-print relative py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center"
          >
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#9a7228] dark:text-[#d4af6a]">
              Journal
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              My <span className="gradient-text-gold">Thoughts</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {THOUGHTS.map((post, idx) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
              >
                <PremiumCard
                  onClick={() => setActivePost(post)}
                  maxTilt={4.5}
                  className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl"
                >
                  <div className="flex h-full flex-col">
                    <div
                      className={`relative flex h-40 items-end overflow-hidden bg-gradient-to-br ${post.accent} p-6`}
                    >
                      <div className="pointer-events-none absolute right-4 top-4 rounded-full border border-[#d4af6a]/30 bg-black/35 px-2.5 py-0.5 font-mono text-[10px] text-[#e0be70]">
                        {post.category}
                      </div>
                      <BookOpen className="pointer-events-none absolute -right-4 -bottom-4 h-28 w-28 text-white/[0.05]" />
                      <h3 className="relative z-10 font-display text-xl font-bold uppercase leading-snug tracking-wide text-white sm:text-2xl">
                        {post.title}
                      </h3>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {post.date} • {post.readTime}
                      </p>
                      <p className="mt-2.5 flex-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                        {post.excerpt}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#9a7228] transition group-hover:gap-2.5 dark:text-[#ecd79e]">
                        Read More
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </PremiumCard>
              </motion.div>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {activePost && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePost(null)}
              className="fixed inset-0 z-[85] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 14 }}
                onClick={(e) => e.stopPropagation()}
                className="glass-card relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
              >
                <button
                  onClick={() => setActivePost(null)}
                  aria-label="Close article"
                  className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-slate-600 dark:border-white/15 dark:text-slate-300"
                >
                  <X className="h-4 w-4" />
                </button>
                <span className="inline-block rounded-full bg-[#d4af6a]/15 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-[#9a7228] dark:text-[#e0be70]">
                  {activePost.category} • {activePost.readTime}
                </span>
                <h3 className="mt-3 pr-8 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                  {activePost.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-slate-500">{activePost.date}</p>
                <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {activePost.content.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="no-print relative py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-14 text-center"
          >
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#9a7228] dark:text-[#d4af6a]">
              Contact
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              Get In <span className="gradient-text-gold">Touch</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col justify-between gap-6 lg:col-span-5"
            >
              <div>
                <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                  Let&apos;s Connect &amp; Collaborate
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Whether you have a project idea, internship opportunity, collaboration in mind, or just want to say hello — feel free to reach out.
                </p>

                <div className="mt-6 space-y-3">
                  <div className="glass-card glass-card-hover flex items-center justify-between gap-3 rounded-2xl p-4">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="flex min-w-0 items-center gap-3"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#d4af6a]/15 text-[#9a7228] dark:text-[#e0be70]">
                        <Mail className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Email
                        </p>
                        <p className="truncate text-xs font-semibold text-slate-900 dark:text-white sm:text-sm">
                          {PROFILE.email}
                        </p>
                      </div>
                    </a>
                    <button
                      onClick={copyEmail}
                      aria-label="Copy email"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-[#d4af6a] hover:text-[#9a7228] dark:border-white/10 dark:text-slate-400 dark:hover:text-[#ecd79e]"
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  <a
                    href={PROFILE.phoneHref}
                    className="glass-card glass-card-hover flex items-center gap-3 rounded-2xl p-4"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#d4af6a]/15 text-[#9a7228] dark:text-[#e0be70]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Phone
                      </p>
                      <p className="truncate text-xs font-semibold text-slate-900 dark:text-white sm:text-sm">
                        {PROFILE.phone}
                      </p>
                    </div>
                  </a>

                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-card glass-card-hover flex items-center gap-3 rounded-2xl p-4"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#d4af6a]/15 text-[#9a7228] dark:text-[#e0be70]">
                      <Linkedin className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        LinkedIn
                      </p>
                      <p className="truncate text-xs font-semibold text-slate-900 dark:text-white sm:text-sm">
                        {PROFILE.linkedinLabel}
                      </p>
                    </div>
                  </a>

                  <div className="glass-card flex items-center gap-3 rounded-2xl p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#d4af6a]/15 text-[#9a7228] dark:text-[#e0be70]">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Location
                      </p>
                      <p className="text-xs font-semibold text-slate-900 dark:text-white sm:text-sm">
                        {PROFILE.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition hover:border-[#d4af6a] hover:text-[#9a7228] dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:text-[#ecd79e]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition hover:border-[#d4af6a] hover:text-[#9a7228] dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:text-[#ecd79e]"
                >
                  <Mail className="h-4 w-4" />
                </a>
                {PROFILE.githubUrl && (
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition hover:border-[#d4af6a] dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                )}
                {PROFILE.instagramUrl && (
                  <a
                    href={PROFILE.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition hover:border-[#d4af6a] dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-200"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                )}
              </div>
            </motion.div>

            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
            >
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your Name"
                      className="w-full rounded-xl border border-slate-300 bg-white/75 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-[#b89046] dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder-slate-500 dark:focus:border-[#d4af6a]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="your@email.com"
                      className="w-full rounded-xl border border-slate-300 bg-white/75 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-[#b89046] dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder-slate-500 dark:focus:border-[#d4af6a]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Project Discussion / Opportunity"
                    className="w-full rounded-xl border border-slate-300 bg-white/75 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-[#b89046] dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder-slate-500 dark:focus:border-[#d4af6a]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your project or idea..."
                    className="w-full resize-none rounded-xl border border-slate-300 bg-white/75 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-[#b89046] dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder-slate-500 dark:focus:border-[#d4af6a]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="btn-gold flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {sending ? (
                    <>
                      Sending...
                      <Loader2 className="h-4 w-4 animate-spin" />
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </motion.form>
          </div>
        </div>

        <AnimatePresence>
          {toast.message && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className={`fixed bottom-20 left-1/2 z-[90] -translate-x-1/2 rounded-full border bg-slate-900/95 px-5 py-2.5 text-xs font-medium text-white shadow-2xl backdrop-blur-md ${
                toast.type === 'error'
                  ? 'border-rose-400/50 text-rose-200'
                  : 'border-emerald-400/45 text-emerald-100'
              }`}
            >
              {toast.message}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <footer className="no-print border-t border-slate-200 py-8 text-center dark:border-white/[0.07]">
        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} {PROFILE.fullName}. Crafted with React, Tailwind CSS &amp; Framer Motion.
        </p>
      </footer>
    </>
  );
}
