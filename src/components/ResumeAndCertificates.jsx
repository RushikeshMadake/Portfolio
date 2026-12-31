import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Download,
  GraduationCap,
  FolderGit2,
  Cpu,
  Mail,
  Linkedin,
  MapPin,
  Award,
  X,
} from 'lucide-react';
import { CERTIFICATES, PROFILE, RESUME } from '../data/portfolioData';

export default function ResumeAndCertificates() {
  const [certTab, setCertTab] = useState('Technical');
  const [selectedCert, setSelectedCert] = useState(null);

  const visibleCerts = CERTIFICATES.filter((c) => c.category === certTab);

  const handlePrintResume = () => {
    window.print();
  };

  return (
    <>
      {/* RESUME SECTION (matches video reel 00:34–00:39 & 00:54) */}
      <section id="resume" className="relative py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-10 flex flex-col items-center text-center"
          >
            <h2 className="font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              My <span className="gradient-text-violet">Resume</span>
            </h2>
            <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400">
              Snapshot of education, featured builds, and core skills — ready to export as PDF.
            </p>
            <button
              onClick={handlePrintResume}
              className="no-print mt-6 inline-flex items-center gap-2 rounded-full gradient-bg-purple px-6 py-2.5 text-xs font-semibold text-white shadow-[0_10px_30px_-8px_rgba(124,58,237,0.75)] transition hover:scale-105"
            >
              <Download className="h-4 w-4" />
              Download Resume (PDF)
            </button>
          </motion.div>

          {/* Clean Full-Width Resume Card */}
          <motion.div
            id="resume-printable"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="glass-card rounded-3xl p-6 sm:p-10"
          >
            {/* Header */}
            <div className="flex flex-col items-center border-b border-slate-200 pb-6 text-center dark:border-white/10">
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                {PROFILE.fullName}
              </h3>
              <p className="mt-1 text-xs font-medium text-violet-600 dark:text-violet-300">
                {PROFILE.expertise}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-600 dark:text-slate-400">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-cyan-400"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {PROFILE.email}
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-cyan-400"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn Profile
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" />
                  {PROFILE.location}
                </span>
              </div>
              <p className="mt-4 max-w-2xl text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                {RESUME.summary}
              </p>
            </div>

            {/* Education */}
            <div className="mt-8">
              <div className="mb-4 flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-violet-500 dark:text-violet-400" />
                <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Education
                </h4>
              </div>
              <div className="space-y-3">
                {RESUME.education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-white/[0.08] dark:bg-white/[0.03]"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          {edu.degree}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                          {edu.institution}
                        </p>
                      </div>
                      <div className="text-right font-mono text-[11px] text-violet-600 dark:text-cyan-300">
                        <p>{edu.period}</p>
                        <p className="text-slate-500 dark:text-slate-400">{edu.score}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Projects Summary */}
            <div className="mt-8">
              <div className="mb-4 flex items-center gap-2">
                <FolderGit2 className="h-5 w-5 text-cyan-500 dark:text-cyan-400" />
                <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Key Projects
                </h4>
              </div>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 sm:text-sm">
                {RESUME.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Skills Chips */}
            <div className="mt-8">
              <div className="mb-4 flex items-center gap-2">
                <Cpu className="h-5 w-5 text-indigo-500 dark:text-indigo-400" />
                <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Skills
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {RESUME.skillChips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-lg border border-slate-200 bg-slate-100/80 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CERTIFICATES SECTION (matches video reel 00:40–00:43 & 00:50–00:52) */}
      <section className="no-print relative py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-10 text-center"
          >
            <h2 className="font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              <span className="gradient-text-violet">Certificates</span>
            </h2>
            <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400">
              Explore achievements — both technical & beyond.
            </p>

            {/* Technical / Other Switch Pills */}
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 p-1 dark:border-white/10 dark:bg-white/[0.04]">
              {['Technical', 'Other'].map((tab) => {
                const active = certTab === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setCertTab(tab)}
                    className={`rounded-full px-6 py-1.5 text-xs font-semibold transition ${
                      active
                        ? 'gradient-bg-purple text-white shadow-md'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={certTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 gap-6 md:grid-cols-3"
            >
              {visibleCerts.map((cert) => (
                <div
                  key={cert.id}
                  onClick={() => setSelectedCert(cert)}
                  className="glass-card glass-card-hover group cursor-pointer rounded-2xl p-4"
                >
                  {/* Visual Certificate Frame */}
                  <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-slate-100 to-slate-200 p-4 dark:border-white/10 dark:from-[#0f1020] dark:to-[#07070c]">
                    <div
                      className={`h-1.5 w-full rounded-full bg-gradient-to-r ${cert.accent} mb-4`}
                    />
                    <div className="flex flex-col items-center py-4 text-center">
                      <span
                        className={`mb-2.5 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${cert.accent} text-white shadow-lg`}
                      >
                        <Award className="h-5 w-5" />
                      </span>
                      <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                        Certificate of Achievement
                      </p>
                      <p className="mt-1.5 font-display text-sm font-bold text-slate-900 dark:text-white">
                        {PROFILE.fullName}
                      </p>
                      <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">
                        {cert.title}
                      </p>
                    </div>
                    <div className="mt-2 h-px w-full bg-slate-300/60 dark:bg-white/10" />
                  </div>

                  <div className="mt-4">
                    <h3 className="font-display text-sm font-bold text-slate-900 group-hover:text-violet-600 dark:text-white dark:group-hover:text-cyan-300">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {cert.issuer} • {cert.date}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Certificate Preview Modal */}
        <AnimatePresence>
          {selectedCert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="fixed inset-0 z-[85] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            >
              <motion.div
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.94, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="glass-card relative w-full max-w-md rounded-3xl p-6 text-center"
              >
                <button
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                  className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 text-slate-600 dark:border-white/15 dark:text-slate-300"
                >
                  <X className="h-4 w-4" />
                </button>
                <div
                  className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${selectedCert.accent} text-white shadow-xl`}
                >
                  <Award className="h-7 w-7" />
                </div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-500 dark:text-cyan-300">
                  {selectedCert.category} Certificate
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {selectedCert.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Awarded to {PROFILE.fullName} • {selectedCert.issuer} ({selectedCert.date})
                </p>
                <p className="mt-4 rounded-xl border border-slate-200 bg-slate-100/70 p-3 text-xs text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                  {selectedCert.credentialNote}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </>
  );
}
