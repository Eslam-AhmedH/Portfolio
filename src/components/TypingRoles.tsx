import { useEffect, useState } from 'react';

interface TypingRolesProps {
  roles: readonly string[];
}

export function TypingRoles({ roles }: TypingRolesProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeoutId: number;

    if (!deleting && displayed.length < current.length) {
      timeoutId = window.setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length + 1));
      }, 65);
    } else if (!deleting && displayed.length === current.length) {
      timeoutId = window.setTimeout(() => {
        setDeleting(true);
      }, 2100);
    } else if (deleting && displayed.length > 0) {
      timeoutId = window.setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length - 1));
      }, 36);
    } else {
      timeoutId = window.setTimeout(() => {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 250);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayed, deleting, roleIndex, roles]);

  return (
    <span className="inline-flex items-center font-mono text-sm sm:text-base text-blue-300">
      <span className="text-slate-500 mr-2">&gt;</span>
      <span>{displayed}</span>
      <span className="ml-0.5 inline-block w-2 h-4 bg-blue-400 animate-caret" />
    </span>
  );
}
