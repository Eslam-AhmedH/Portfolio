import { useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface TerminalCardProps {
  repoCount?: number;
}

export function TerminalCard({ repoCount }: TerminalCardProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'architecture'>('profile');

  return (
    <div className="relative group animate-float-slow">
      {/* Ambient glow */}
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-blue-600/25 via-indigo-500/20 to-cyan-400/20 blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative rounded-2xl border border-slate-800/90 bg-[#0B1120]/95 backdrop-blur-xl shadow-2xl overflow-hidden">
        {/* Window Top Bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800/80 bg-slate-900/70">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500/80" />
            <span className="w-3 h-3 rounded-full bg-amber-400/80" />
            <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
            <span className="ml-2 text-xs font-mono text-slate-400">
              eslam@backend:~/{activeTab === 'profile' ? 'engineer.json' : 'architecture.yml'}
            </span>
          </div>

          <div className="flex items-center gap-1 rounded-lg bg-slate-950/70 p-0.5 border border-slate-800">
            <button
              type="button"
              onClick={() => setActiveTab('profile')}
              className={`px-2.5 py-1 text-[11px] font-mono rounded-md transition-colors cursor-pointer ${
                activeTab === 'profile'
                  ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              profile
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('architecture')}
              className={`px-2.5 py-1 text-[11px] font-mono rounded-md transition-colors cursor-pointer ${
                activeTab === 'architecture'
                  ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              stack
            </button>
          </div>
        </div>

        {/* Code Body */}
        <div className="p-5 sm:p-6 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto">
          {activeTab === 'profile' ? (
            <pre className="text-slate-300 m-0">
              <code>
                <span className="text-slate-500">{'{'}</span>
                {'\n'}
                {'  '}
                <span className="text-blue-400">"engineer"</span>:{' '}
                <span className="text-emerald-300">"{PROFILE.name}"</span>,{'\n'}
                {'  '}
                <span className="text-blue-400">"focus"</span>:{' '}
                <span className="text-emerald-300">"Backend & Distributed Systems"</span>,{'\n'}
                {'  '}
                <span className="text-blue-400">"primaryStack"</span>: [
                <span className="text-amber-300">"ASP.NET Core"</span>,{' '}
                <span className="text-amber-300">"Spring Boot"</span>,{' '}
                <span className="text-amber-300">"React"</span>],{'\n'}
                {'  '}
                <span className="text-blue-400">"architecture"</span>: [
                <span className="text-cyan-300">"Clean Arch"</span>,{' '}
                <span className="text-cyan-300">"Modular Monolith"</span>,{' '}
                <span className="text-cyan-300">"AOP"</span>],{'\n'}
                {'  '}
                <span className="text-blue-400">"education"</span>:{' '}
                <span className="text-emerald-300">"B.Sc. Software Eng. (Helwan '27)"</span>,{'\n'}
                {'  '}
                <span className="text-blue-400">"location"</span>:{' '}
                <span className="text-emerald-300">"{PROFILE.location}"</span>,{'\n'}
                {'  '}
                <span className="text-blue-400">"publicRepos"</span>:{' '}
                <span className="text-violet-300">{repoCount ?? '4+'}</span>,{'\n'}
                {'  '}
                <span className="text-blue-400">"status"</span>:{' '}
                <span className="text-emerald-400">"OPEN_FOR_OPPORTUNITIES"</span>
                {'\n'}
                <span className="text-slate-500">{'}'}</span>
              </code>
            </pre>
          ) : (
            <pre className="text-slate-300 m-0">
              <code>
                <span className="text-slate-500"># Production Engineering Blueprint</span>
                {'\n'}
                <span className="text-blue-400">services</span>:{'\n'}
                {'  '}
                <span className="text-cyan-300">dotnet_api</span>:{' '}
                <span className="text-emerald-300">ASP.NET Core + EF Core + SignalR</span>
                {'\n'}
                {'  '}
                <span className="text-cyan-300">spring_core</span>:{' '}
                <span className="text-emerald-300">Spring Boot + AOP Audit + REST</span>
                {'\n'}
                {'  '}
                <span className="text-cyan-300">search_engine</span>:{' '}
                <span className="text-emerald-300">Apache Spark + TF-IDF + Cosine</span>
                {'\n'}
                <span className="text-blue-400">datastores</span>:{'\n'}
                {'  '}
                <span className="text-amber-300">- SQL Server / MySQL / PostgreSQL</span>
                {'\n'}
                {'  '}
                <span className="text-amber-300">- MongoDB / Neo4j</span>
                {'\n'}
                <span className="text-blue-400">delivery</span>:{'\n'}
                {'  '}
                <span className="text-violet-300">containers</span>:{' '}
                <span className="text-emerald-300">Docker & Docker Compose (&lt; 5m setup)</span>
                {'\n'}
                {'  '}
                <span className="text-violet-300">contracts</span>:{' '}
                <span className="text-emerald-300">Swagger / OpenAPI 3.0</span>
              </code>
            </pre>
          )}
        </div>

        {/* Bottom Status Bar */}
        <div className="px-5 py-2.5 border-t border-slate-800/80 bg-slate-950/60 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>github.com/{PROFILE.githubUsername}</span>
          </div>
          <span className="text-blue-400">UTF-8 • SOLID</span>
        </div>
      </div>
    </div>
  );
}
