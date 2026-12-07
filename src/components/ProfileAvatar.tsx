import { useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface ProfileAvatarProps {
  githubAvatarUrl?: string;
}

export function ProfileAvatar({ githubAvatarUrl }: ProfileAvatarProps) {
  // Try local public/profile.jpg first, then GitHub profile photo, then monogram fallback
  const [stage, setStage] = useState<'local' | 'github' | 'fallback'>('local');

  const currentSrc =
    stage === 'local'
      ? './profile.jpg'
      : githubAvatarUrl || `https://github.com/${PROFILE.githubUsername}.png?size=400`;

  const handleError = () => {
    if (stage === 'local') {
      setStage('github');
    } else if (stage === 'github') {
      setStage('fallback');
    }
  };

  return (
    <div className="relative inline-flex items-center gap-4">
      <div className="relative group shrink-0">
        {/* Breathing outer pulse ring */}
        <div
          aria-hidden="true"
          className="absolute -inset-2 rounded-full border border-blue-400/35 animate-pulse-ring pointer-events-none"
        />

        {/* Slowly rotating conic-gradient energy halo */}
        <div
          aria-hidden="true"
          className="absolute -inset-[3px] rounded-full bg-[conic-gradient(from_0deg,#3B82F6,#6366F1,#06B6D4,#3B82F6)] opacity-80 blur-[1px] animate-spin-slow"
        />

        {/* Avatar container */}
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full p-[3px] bg-[#070B14] overflow-hidden shadow-xl shadow-blue-950/60">
          {stage !== 'fallback' ? (
            <img
              src={currentSrc}
              alt={PROFILE.name}
              onError={handleError}
              className="w-full h-full rounded-full object-cover object-center transition-transform duration-500 group-hover:scale-105 bg-slate-900"
            />
          ) : (
            <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white font-mono text-2xl font-extrabold">
              {PROFILE.initials}
            </div>
          )}
        </div>

        {/* Live heartbeat status indicator */}
        <span
          title="Available for Backend & Full-Stack roles"
          className="absolute bottom-1 right-1 flex h-4 w-4"
        >
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-[#070B14]" />
        </span>
      </div>

      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Available for Opportunities</span>
        </div>
        <p className="font-mono text-xs text-slate-400 pl-1">
          {PROFILE.location} • Helwan FCAI &apos;27
        </p>
      </div>
    </div>
  );
}
