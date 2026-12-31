import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Download,
  GraduationCap,
  Briefcase,
  FolderGit2,
  Cpu,
  Mail,
  Phone,
  Linkedin,
  MapPin,
  Award,
  Users,
  X,
} from 'lucide-react';
import { CERTIFICATES, PROFILE, RESUME } from '../data/portfolioData';
import PremiumCard from './PremiumCard';

export default function ResumeAndCertificates() {
  const [certTab, setCertTab] = useState('All');
  const [selectedCert, setSelectedCert] = useState(null);

  const visibleCerts =
    certTab === 'All' ? CERTIFICATES : CERTIFICATES.filter((c) => c.category === certTab);

  return (
    <>
      {/* RESUME SECTION — synced verbatim with Rushikesh's uploaded PDF resume */}
      <section id="resume" className="relative py-24 sm:py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-10 flex flex-col items-center text-center"
          >
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#9a7228] dark:text-[#d4af6a]">
              Curriculum Vitae
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              My <span className="gradient-text-gold">Resume</span>
            </h2>
            <div className="no-print mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href="/Rushikesh_Madake_Resume.pdf"
                download="Rushikesh_Madake_Resume.pdf"
                className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold"
              >
                <Download className="h-4 w-4" />
                Download Resume (PDF)
              </a>
              <a
                href="/Rushikesh_Madake_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/60 px-6 py-2.5 text-xs font-semibold text-slate-800 backdrop-blur-md transition hover:border-[#b89046] hover:text-[#9a7228] dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-100 dark:hover:border-[#d4af6a]/70 dark:hover:text-[#ecd79e]"
              >
                View Original PDF
              </a>
            </div>
          </motion.div>

          <motion.div
            id="resume-printable"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65 }}
            className="glass-card rounded-3xl p-6 sm:p-10"
          >
            {/* Header */}
            <div className="flex flex-col items-center border-b border-slate-200 pb-6 text-center dark:border-white/10">
              <h3 className="font-display text-2xl font-bold tracking-wide text-slate-900 dark:text-white sm:text-3xl">
                {PROFILE.displayName}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[#9a7228] dark:text-[#ecd79e]">
                {PROFILE.headline}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#b89046] dark:text-[#d4af6a]" />
                  {PROFILE.location}
                </span>
                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex items-center gap-1.5 hover:text-[#d4af6a]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#b89046] dark:text-[#d4af6a]" />
                  {PROFILE.phone}
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#d4af6a]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#b89046] dark:text-[#d4af6a]" />
                  {PROFILE.email}
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#d4af6a]"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[#b89046] dark:text-[#d4af6a]" />
                  LinkedIn
                </a>
              </div>
              <p className="mt-4 max-w-3xl text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                {RESUME.summary}
              </p>
            </div>

            {/* Education */}
            <div className="mt-8">
              <div className="mb-3.5 flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-[#b89046] dark:text-[#d4af6a]" />
                <h4 className="font-display text-base font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  Education
                </h4>
              </div>
              <div className="space-y-3">
                {RESUME.education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-white/[0.08] dark:bg-white/[0.025]"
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
                      <div className="text-right font-mono text-[11px] text-[#9a7228] dark:text-[#e0be70]">
                        <p>{edu.period}</p>
                        <p className="text-slate-500 dark:text-slate-400">{edu.score}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Internship Experience */}
            <div className="mt-8">
              <div className="mb-3.5 flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-[#b89046] dark:text-[#d4af6a]" />
                <h4 className="font-display text-base font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  Internship Experience
                </h4>
              </div>
              <div className="space-y-4">
                {RESUME.experience.map((exp, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-white/[0.08] dark:bg-white/[0.025]"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          {exp.role}
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-[#9a7228] dark:text-[#d4af6a]">
                          {exp.company}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="mt-3 space-y-1.5 text-xs text-slate-600 dark:text-slate-300 sm:text-sm">
                      {exp.points.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4af6a]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills Table */}
            <div className="mt-8">
              <div className="mb-3.5 flex items-center gap-2">
                <Cpu className="h-5 w-5 text-[#b89046] dark:text-[#d4af6a]" />
                <h4 className="font-display text-base font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  Technical Skills
                </h4>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {RESUME.technicalSkillGroups.map((group) => (
                  <div
                    key={group.label}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-xs dark:border-white/[0.07] dark:bg-white/[0.025]"
                  >
                    <span className="font-semibold text-[#9a7228] dark:text-[#ecd79e]">
                      {group.label}:{' '}
                    </span>
                    <span className="text-slate-700 dark:text-slate-300">{group.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Projects */}
            <div className="mt-8">
              <div className="mb-3.5 flex items-center gap-2">
                <FolderGit2 className="h-5 w-5 text-[#b89046] dark:text-[#d4af6a]" />
                <h4 className="font-display text-base font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  Projects
                </h4>
              </div>
              <div className="space-y-4">
                {RESUME.projectItems.map((proj, idx) => (
                  <div
                    key={proj.title}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-white/[0.08] dark:bg-white/[0.025]"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {idx + 1}. {proj.title}
                      </p>
                      <span className="font-mono text-[11px] text-[#9a7228] dark:text-[#e0be70]">
                        {proj.stack}
                      </span>
                    </div>
                    <ul className="mt-2.5 space-y-1.5 text-xs text-slate-600 dark:text-slate-300 sm:text-sm">
                      {proj.points.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4af6a]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Soft Skills */}
            <div className="mt-8">
              <div className="mb-3.5 flex items-center gap-2">
                <Users className="h-5 w-5 text-[#b89046] dark:text-[#d4af6a]" />
                <h4 className="font-display text-base font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  Soft Skills
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {RESUME.softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-slate-200 bg-slate-100/80 px-3.5 py-1.5 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CERTIFICATES SECTION */}
      <section className="no-print relative py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-10 text-center"
          >
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#9a7228] dark:text-[#d4af6a]">
              Verified Credentials
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              <span className="gradient-text-gold">Certifications</span>
            </h2>

            <div className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/70 p-1 dark:border-white/10 dark:bg-white/[0.03]">
              {['All', 'Technical', 'Training'].map((tab) => {
                const active = certTab === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setCertTab(tab)}
                    className={`rounded-full px-5 py-1.5 text-xs font-semibold transition ${
                      active
                        ? 'btn-gold'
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
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              {visibleCerts.map((cert) => (
                <PremiumCard
                  key={cert.id}
                  onClick={() => setSelectedCert(cert)}
                  maxTilt={7}
                  className="group cursor-pointer rounded-2xl p-4"
                >
                  {cert.image ? (
                    <div className="relative h-40 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-[#090a0e]">
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="relative h-40 overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-slate-100 to-slate-200 p-4 dark:border-white/10 dark:from-[#12141a] dark:to-[#090a0e]">
                      <div className={`mb-3 h-1 w-full rounded-full bg-gradient-to-r ${cert.accent}`} />
                      <div className="flex flex-col items-center py-2 text-center">
                        <span
                          className={`mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br ${cert.accent} text-white shadow-lg`}
                        >
                          <Award className="h-4 w-4" />
                        </span>
                        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                          {cert.pdf ? 'Official PDF Certificate' : 'Certificate'}
                        </p>
                        <p className="mt-1 font-display text-xs font-bold text-slate-900 dark:text-white">
                          {PROFILE.fullName}
                        </p>
                        {cert.badge && (
                          <span className="mt-2 rounded-full border border-[#d4af6a]/30 bg-[#d4af6a]/15 px-2.5 py-0.5 font-mono text-[9px] font-semibold text-[#9a7228] dark:text-[#ecd79e]">
                            {cert.badge}
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="mt-4">
                    <h3 className="font-display text-sm font-bold text-slate-900 group-hover:text-[#9a7228] dark:text-white dark:group-hover:text-[#ecd79e]">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {cert.issuer}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-[#9a7228] dark:text-[#d4af6a]">
                      {cert.date}
                    </p>
                  </div>
                </PremiumCard>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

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
                className={`glass-card relative max-h-[92vh] w-full overflow-y-auto rounded-3xl p-6 text-center ${
                  selectedCert.image || selectedCert.pdf ? 'max-w-3xl' : 'max-w-md'
                }`}
              >
                <button
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                  className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 bg-white/80 text-slate-600 dark:border-white/15 dark:bg-black/40 dark:text-slate-300"
                >
                  <X className="h-4 w-4" />
                </button>
                {selectedCert.image ? (
                  <div className="mb-5 overflow-hidden rounded-2xl border border-white/10 bg-black/20">
                    <img
                      src={selectedCert.image}
                      alt={selectedCert.title}
                      className="mx-auto max-h-[62vh] w-auto object-contain"
                    />
                  </div>
                ) : selectedCert.pdf ? (
                  <div className="mb-5 overflow-hidden rounded-2xl border border-white/10 bg-white">
                    <iframe
                      src={selectedCert.pdf}
                      title={selectedCert.title}
                      className="h-[58vh] w-full border-0"
                    />
                  </div>
                ) : (
                  <div
                    className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${selectedCert.accent} text-white shadow-xl`}
                  >
                    <Award className="h-7 w-7" />
                  </div>
                )}
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9a7228] dark:text-[#e0be70]">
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
                {selectedCert.pdf && (
                  <a
                    href={selectedCert.pdf}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-gold mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Open Original PDF
                  </a>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </>
  );
}
