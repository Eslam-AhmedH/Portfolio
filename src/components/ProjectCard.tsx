import type { FeaturedProject } from '../data/portfolio';
import type { GitHubRepo } from '../hooks/useGitHubRepos';
import { ArrowUpRightIcon, GitHubIcon, StarIcon } from './Icons';

interface ProjectCardProps {
  project: FeaturedProject;
  matchedRepo?: GitHubRepo;
}

const ACCENT_STYLES: Record<
  FeaturedProject['accent'],
  {
    topBar: string;
    badge: string;
    borderHover: string;
    titleHover: string;
    nodeBg: string;
    dot: string;
  }
> = {
  blue: {
    topBar: 'from-blue-500 via-sky-400 to-indigo-500',
    badge: 'bg-blue-500/10 text-blue-300 border-blue-500/25',
    borderHover: 'hover:border-blue-500/40',
    titleHover: 'group-hover:text-blue-400',
    nodeBg: 'bg-blue-500/10 border-blue-500/25 text-blue-200',
    dot: 'bg-blue-400',
  },
  violet: {
    topBar: 'from-violet-500 via-purple-400 to-fuchsia-500',
    badge: 'bg-violet-500/10 text-violet-300 border-violet-500/25',
    borderHover: 'hover:border-violet-500/40',
    titleHover: 'group-hover:text-violet-400',
    nodeBg: 'bg-violet-500/10 border-violet-500/25 text-violet-200',
    dot: 'bg-violet-400',
  },
  cyan: {
    topBar: 'from-cyan-500 via-teal-400 to-blue-500',
    badge: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/25',
    borderHover: 'hover:border-cyan-500/40',
    titleHover: 'group-hover:text-cyan-400',
    nodeBg: 'bg-cyan-500/10 border-cyan-500/25 text-cyan-200',
    dot: 'bg-cyan-400',
  },
  emerald: {
    topBar: 'from-emerald-500 via-teal-400 to-cyan-500',
    badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25',
    borderHover: 'hover:border-emerald-500/40',
    titleHover: 'group-hover:text-emerald-400',
    nodeBg: 'bg-emerald-500/10 border-emerald-500/25 text-emerald-200',
    dot: 'bg-emerald-400',
  },
};

export function ProjectCard({ project, matchedRepo }: ProjectCardProps) {
  const styles = ACCENT_STYLES[project.accent];
  const repoUrl = matchedRepo?.html_url ?? project.fallbackRepoUrl;
  const demoUrl = matchedRepo?.homepage && matchedRepo.homepage.trim().length > 0
    ? matchedRepo.homepage
    : null;

  return (
    <article
      className={`group relative rounded-2xl bg-[#0B1120]/90 border border-slate-800/80 ${styles.borderHover} transition-all duration-300 flex flex-col overflow-hidden hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-950/30`}
    >
      {/* Top gradient accent bar */}
      <div className={`h-1 w-full bg-gradient-to-r ${styles.topBar}`} />

      <div className="p-6 sm:p-7 flex-1 flex flex-col">
        {/* Meta row */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-full border ${styles.badge}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${styles.dot}`} />
            {project.badge}
          </span>
          <span className="text-xs font-mono text-slate-400">{project.period}</span>
        </div>

        {/* Title & Context */}
        <div className="mb-4">
          <h3
            className={`text-xl sm:text-2xl font-bold text-white tracking-tight transition-colors ${styles.titleHover}`}
          >
            {project.title}
          </h3>
          <p className="text-sm font-medium text-slate-300 mt-1">{project.subtitle}</p>
          <p className="text-xs font-mono text-slate-500 mt-1">{project.context}</p>
        </div>

        {/* Visual Architecture Flow */}
        <div className="mb-5 p-3 rounded-xl bg-slate-950/70 border border-slate-800/80">
          <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-2">
            System Flow
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {project.architectureNodes.map((node, index) => (
              <div key={node} className="flex items-center gap-1.5">
                <span
                  className={`text-[11px] font-mono px-2 py-0.5 rounded-md border ${styles.nodeBg}`}
                >
                  {node}
                </span>
                {index < project.architectureNodes.length - 1 && (
                  <span
                    className="text-blue-400/80 text-xs font-mono inline-block animate-flow-arrow"
                    style={{ animationDelay: `${index * 220}ms` }}
                  >
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Highlights */}
        <ul className="space-y-2.5 text-sm text-slate-400 leading-relaxed mb-6 flex-1">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${styles.dot}`} />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 border border-slate-800"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Footer links */}
        <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <a
              href={repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-blue-400 transition-colors"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>{matchedRepo ? 'View Repository' : 'Source on GitHub'}</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </a>

            {demoUrl && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-slate-400 hover:text-white transition-colors"
              >
                <span>Live Demo</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          {matchedRepo && matchedRepo.stargazers_count > 0 && (
            <span className="inline-flex items-center gap-1 text-xs font-mono text-amber-300/90 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-md">
              <StarIcon className="w-3.5 h-3.5" />
              {matchedRepo.stargazers_count}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
