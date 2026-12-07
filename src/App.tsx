import { useEffect, useState } from 'react';
import {
  EDUCATION,
  FEATURED_PROJECTS,
  PROFILE,
  SKILL_GROUPS,
  TRAINING,
} from './data/portfolio';
import { useGitHubRepos } from './hooks/useGitHubRepos';
import {
  ArrowUpRightIcon,
  AwardIcon,
  CheckIcon,
  CloseIcon,
  CodeIcon,
  CopyIcon,
  CpuIcon,
  DatabaseIcon,
  GitHubIcon,
  GraduationCapIcon,
  LayersIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  MenuIcon,
  PhoneIcon,
  ServerIcon,
  TerminalIcon,
} from './components/Icons';
import { TerminalCard } from './components/TerminalCard';
import { ProjectCard } from './components/ProjectCard';
import { GitHubReposSection } from './components/GitHubReposSection';
import { LivingBackground } from './components/LivingBackground';
import { ProfileAvatar } from './components/ProfileAvatar';
import { Reveal } from './components/Reveal';
import { TypingRoles } from './components/TypingRoles';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#repositories', label: 'GitHub' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
] as const;

const CYCLING_ROLES = [
  'Backend Software Engineer (ASP.NET Core & Spring Boot)',
  'Clean Architecture & Modular Monolith Builder',
  'Distributed Systems & Apache Spark Developer',
  'Full-Stack Engineer (C#, Java, React, Docker)',
] as const;

type ProjectFilter = 'All' | 'Backend & Full-Stack' | 'Distributed Systems';

function getSkillIcon(id: string) {
  switch (id) {
    case 'languages':
      return <CodeIcon className="w-5 h-5 text-blue-400" />;
    case 'backend':
      return <ServerIcon className="w-5 h-5 text-indigo-400" />;
    case 'databases':
      return <DatabaseIcon className="w-5 h-5 text-emerald-400" />;
    case 'distributed':
      return <CpuIcon className="w-5 h-5 text-cyan-400" />;
    case 'frontend':
      return <LayersIcon className="w-5 h-5 text-violet-400" />;
    case 'devops':
      return <TerminalIcon className="w-5 h-5 text-amber-400" />;
    default:
      return <AwardIcon className="w-5 h-5 text-sky-400" />;
  }
}

export default function App() {
  const { repos, profileStats, loading, error, findMatchingRepo } = useGitHubRepos();
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('All');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (total > 0) {
        setScrollProgress((window.scrollY / total) * 100);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredProjects =
    projectFilter === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === projectFilter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = PROFILE.emailHref;
    }
  };

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-300 selection:bg-blue-500/30 selection:text-white relative">
      {/* Living Neural Canvas, Breathing Orbs & Cursor Spotlight */}
      <LivingBackground />

      {/* Navigation Header */}
      <header className="fixed top-0 inset-x-0 z-50 bg-[#070B14]/75 backdrop-blur-xl border-b border-slate-800/80">
        {/* Live Scroll Progress Bar */}
        <div
          aria-hidden="true"
          className="h-[2px] bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500 transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="max-w-6xl mx-auto px-6 h-16 sm:h-20 flex items-center justify-between">
          <a
            href="#"
            className="flex items-center gap-2.5 text-white font-extrabold tracking-tight text-lg group"
          >
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-sm font-mono font-bold shadow-lg shadow-blue-600/20 group-hover:scale-105 transition-transform">
              {PROFILE.initials}
            </span>
            <span className="hidden sm:inline">
              Eslam<span className="text-blue-400">.dev</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-400">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors relative after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-blue-400 after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Quick Actions */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
            >
              <GitHubIcon className="w-5 h-5" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
            >
              <LinkedInIcon className="w-5 h-5" />
            </a>
            <a
              href="#contact"
              className="ml-1 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-all shadow-lg shadow-blue-600/20 hover:shadow-blue-500/40"
            >
              Hire / Contact
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors"
          >
            {mobileMenuOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-800/80 bg-[#0B1120]/95 backdrop-blur-xl px-6 py-5 space-y-4">
            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-medium text-slate-300 hover:text-white py-1"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="pt-3 border-t border-slate-800 flex items-center gap-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-slate-900 border border-slate-800 text-sm font-medium text-white"
              >
                <GitHubIcon className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-blue-600 text-sm font-medium text-white"
              >
                <LinkedInIcon className="w-4 h-4" />
                LinkedIn
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="pt-28 sm:pt-36 pb-20 px-6 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Intro */}
            <div className="lg:col-span-7 space-y-6">
              {/* Living Profile Photo + Status */}
              <ProfileAvatar githubAvatarUrl={profileStats?.avatar_url} />

              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.08] tracking-tight">
                  {PROFILE.name}
                  <span className="block mt-2 text-2xl sm:text-3xl lg:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 animate-gradient-text">
                    Architecting Scalable Backend &amp; Distributed Systems
                  </span>
                </h1>

                {/* Live Typing Role */}
                <div className="min-h-[28px] pt-1">
                  <TypingRoles roles={CYCLING_ROLES} />
                </div>
              </div>

              <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl">
                {PROFILE.summary}
              </p>

              {/* CTA Row */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all shadow-lg shadow-blue-600/25 hover:shadow-blue-500/40 hover:-translate-y-0.5"
                >
                  <span>Explore Projects</span>
                  <ArrowUpRightIcon className="w-4 h-4" />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-white font-medium text-sm border border-slate-800 transition-all hover:-translate-y-0.5"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-white font-medium text-sm border border-slate-800 transition-all hover:-translate-y-0.5"
                >
                  <LinkedInIcon className="w-4 h-4 text-blue-400" />
                  <span>LinkedIn</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-950/80 hover:bg-slate-900 text-slate-300 hover:text-white font-mono text-xs border border-slate-800 transition-colors cursor-pointer"
                  title="Copy email address"
                >
                  {copiedEmail ? (
                    <>
                      <CheckIcon className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-300">Copied!</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="w-4 h-4 text-slate-400" />
                      <span>{PROFILE.email}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Floating Terminal / Architecture Card */}
            <div className="lg:col-span-5">
              <TerminalCard repoCount={profileStats?.public_repos} />
            </div>
          </div>

          {/* Engineering Metrics Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16">
            {PROFILE.stats.map((stat, idx) => (
              <Reveal key={stat.label} delayMs={idx * 80}>
                <div className="rounded-2xl bg-[#0B1120]/80 backdrop-blur-sm border border-slate-800/80 p-5 hover:border-blue-500/40 hover:-translate-y-0.5 transition-all duration-300 h-full">
                  <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
                    {stat.value}
                  </div>
                  <div className="text-sm font-semibold text-slate-200 mt-1">{stat.label}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{stat.detail}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 01. About / Engineering Pillars */}
        <section id="about" className="py-20 border-t border-slate-800/60">
          <div className="max-w-6xl mx-auto px-6">
            <Reveal>
              <div className="mb-12">
                <p className="text-xs font-mono uppercase tracking-widest text-blue-400 mb-2">
                  01. Engineering Philosophy
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  How I Design &amp; Build Software
                </h2>
                <p className="text-slate-400 mt-2 max-w-2xl">
                  Strong fundamentals in architecture, clean boundaries, observability, and reproducible deployments.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PROFILE.engineeringPillars.map((pillar, idx) => (
                <Reveal key={pillar.title} delayMs={idx * 100}>
                  <div className="rounded-2xl bg-[#0B1120]/80 backdrop-blur-sm border border-slate-800/80 p-6 hover:border-blue-500/40 hover:-translate-y-1 transition-all duration-300 h-full">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-5 text-blue-400 font-mono text-sm font-bold">
                      0{idx + 1}
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{pillar.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 02. Featured Systems & Projects */}
        <section id="projects" className="py-20 border-t border-slate-800/60">
          <div className="max-w-6xl mx-auto px-6">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                  <p className="text-xs font-mono uppercase tracking-widest text-blue-400 mb-2">
                    02. Featured Engineering Work
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                    Shipped Systems &amp; Projects
                  </h2>
                  <p className="text-slate-400 mt-2 max-w-2xl">
                    Real-world full-stack and distributed systems built with ASP.NET Core, Spring Boot, Apache Spark, Laravel, React, and Docker.
                  </p>
                </div>

                {/* Category Filter */}
                <div className="inline-flex rounded-xl bg-slate-900/90 p-1 border border-slate-800 self-start md:self-auto">
                  {(['All', 'Backend & Full-Stack', 'Distributed Systems'] as const).map(
                    (filter) => (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => setProjectFilter(filter)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                          projectFilter === filter
                            ? 'bg-blue-600 text-white shadow'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {filter}
                      </button>
                    )
                  )}
                </div>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
              {filteredProjects.map((project, idx) => (
                <Reveal key={project.id} delayMs={idx * 100} className="flex">
                  <ProjectCard
                    project={project}
                    matchedRepo={findMatchingRepo(project.repoKeywords)}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 03. Live GitHub Repositories */}
        <Reveal>
          <GitHubReposSection repos={repos} loading={loading} error={error} />
        </Reveal>

        {/* 04. Technical Skills Matrix */}
        <section id="skills" className="py-20 border-t border-slate-800/60">
          <div className="max-w-6xl mx-auto px-6">
            <Reveal>
              <div className="mb-12">
                <p className="text-xs font-mono uppercase tracking-widest text-blue-400 mb-2">
                  04. Technical Arsenal
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  Skills &amp; Technologies
                </h2>
                <p className="text-slate-400 mt-2 max-w-2xl">
                  Production technologies, database engines, distributed computing tools, and engineering principles I work with daily.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {SKILL_GROUPS.map((group, idx) => (
                <Reveal
                  key={group.id}
                  delayMs={idx * 65}
                  className={group.id === 'concepts' ? 'md:col-span-2 lg:col-span-3' : ''}
                >
                  <div className="rounded-2xl bg-[#0B1120]/85 backdrop-blur-sm border border-slate-800/80 p-6 hover:border-blue-500/35 hover:-translate-y-0.5 transition-all duration-300 h-full">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                        {getSkillIcon(group.id)}
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-white">{group.title}</h3>
                        <p className="text-xs text-slate-500">{group.subtitle}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs font-mono px-3 py-1.5 rounded-lg bg-slate-900/90 text-slate-200 border border-slate-800 hover:border-blue-500/40 hover:text-blue-300 hover:-translate-y-0.5 transition-all"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 05. Education & Training */}
        <section id="education" className="py-20 border-t border-slate-800/60">
          <div className="max-w-6xl mx-auto px-6">
            <Reveal>
              <div className="mb-12">
                <p className="text-xs font-mono uppercase tracking-widest text-blue-400 mb-2">
                  05. Background &amp; Credentials
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  Education &amp; Specialized Training
                </h2>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Education Card */}
              <Reveal className="lg:col-span-5 flex">
                <div className="rounded-2xl bg-gradient-to-b from-blue-950/35 to-[#0B1120] border border-blue-500/25 p-7 flex flex-col justify-between w-full hover:border-blue-400/40 transition-colors">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400">
                        <GraduationCapIcon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-mono px-3 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20">
                        {EDUCATION.period}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white">{EDUCATION.degree}</h3>
                    <p className="text-sm font-medium text-blue-300 mt-1">
                      {EDUCATION.institution}
                    </p>
                    <p className="text-xs font-mono text-slate-400 mt-1 flex items-center gap-1.5">
                      <MapPinIcon className="w-3.5 h-3.5" />
                      {EDUCATION.location}
                    </p>

                    <ul className="mt-6 space-y-2.5 text-sm text-slate-300 leading-relaxed">
                      {EDUCATION.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>

              {/* Training & Certifications */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                {TRAINING.map((item, idx) => (
                  <Reveal key={item.title} delayMs={(idx + 1) * 100}>
                    <div className="rounded-2xl bg-[#0B1120]/90 backdrop-blur-sm border border-slate-800/80 hover:border-indigo-500/35 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-0.5">
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3">
                          <span className="px-2.5 py-1 rounded-lg bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 font-mono text-xs font-bold">
                            {item.acronym}
                          </span>
                          <div>
                            <h3 className="text-lg font-bold text-white">{item.title}</h3>
                            <p className="text-xs text-slate-400">{item.organization}</p>
                          </div>
                        </div>
                        <span className="text-xs font-mono text-slate-400">{item.period}</span>
                      </div>

                      <p className="text-sm text-slate-300 leading-relaxed mb-4">
                        {item.description}{' '}
                        <span className="text-blue-400 font-medium">{item.appliedIn}.</span>
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 border border-slate-800"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 06. Contact Section */}
        <section id="contact" className="py-24 border-t border-slate-800/60">
          <div className="max-w-4xl mx-auto px-6">
            <Reveal>
              <div className="rounded-3xl bg-gradient-to-br from-[#0E172A]/95 via-[#0B1120]/95 to-[#0A1020]/95 backdrop-blur-md border border-slate-800 p-8 sm:p-12 text-center relative overflow-hidden">
                <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-blue-600/15 blur-3xl rounded-full animate-breathe-orb" />

                <p className="text-xs font-mono uppercase tracking-widest text-blue-400 mb-3">
                  06. Get In Touch
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Let&apos;s Build Scalable Systems Together
                </h2>
                <p className="text-slate-400 mt-4 max-w-xl mx-auto leading-relaxed">
                  I&apos;m actively seeking Backend or Full-Stack Software Engineering internships and junior roles where I can contribute to production-grade systems.
                </p>

                {/* Contact Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-9 text-left">
                  <a
                    href={PROFILE.emailHref}
                    className="rounded-2xl bg-slate-950/70 border border-slate-800 hover:border-blue-500/40 p-4 transition-all hover:-translate-y-0.5 group"
                  >
                    <MailIcon className="w-5 h-5 text-blue-400 mb-2" />
                    <div className="text-xs font-mono text-slate-500">Email</div>
                    <div className="text-sm font-medium text-white group-hover:text-blue-400 transition-colors truncate mt-0.5">
                      {PROFILE.email}
                    </div>
                  </a>

                  <a
                    href={PROFILE.phoneHref}
                    className="rounded-2xl bg-slate-950/70 border border-slate-800 hover:border-emerald-500/40 p-4 transition-all hover:-translate-y-0.5 group"
                  >
                    <PhoneIcon className="w-5 h-5 text-emerald-400 mb-2" />
                    <div className="text-xs font-mono text-slate-500">Phone</div>
                    <div className="text-sm font-medium text-white group-hover:text-emerald-400 transition-colors mt-0.5">
                      {PROFILE.phone}
                    </div>
                  </a>

                  <div className="rounded-2xl bg-slate-950/70 border border-slate-800 p-4">
                    <MapPinIcon className="w-5 h-5 text-violet-400 mb-2" />
                    <div className="text-xs font-mono text-slate-500">Location</div>
                    <div className="text-sm font-medium text-white mt-0.5">
                      {PROFILE.location}
                    </div>
                  </div>
                </div>

                {/* Social Buttons */}
                <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
                  <a
                    href={PROFILE.emailHref}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all shadow-lg shadow-blue-600/25 hover:-translate-y-0.5"
                  >
                    <MailIcon className="w-4 h-4" />
                    <span>Send an Email</span>
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm border border-slate-700 transition-all hover:-translate-y-0.5"
                  >
                    <LinkedInIcon className="w-4 h-4 text-blue-400" />
                    <span>Connect on LinkedIn</span>
                    <ArrowUpRightIcon className="w-4 h-4 text-slate-400" />
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm border border-slate-700 transition-all hover:-translate-y-0.5"
                  >
                    <GitHubIcon className="w-4 h-4" />
                    <span>Follow on GitHub</span>
                    <ArrowUpRightIcon className="w-4 h-4 text-slate-400" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800/80 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
          <div>
            © {new Date().getFullYear()} {PROFILE.name}. Built with React, TypeScript &amp; Tailwind CSS.
          </div>
          <div className="flex items-center gap-5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a href={PROFILE.emailHref} className="hover:text-white transition-colors">
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
