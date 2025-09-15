'use client';

import { useEffect, useState } from 'react';
import { FiSun, FiMoon } from 'react-icons/fi';

export default function ThemeToggle({ onToggle }: { onToggle: (isDark: boolean) => void }) {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    onToggle(dark);
  }, [dark]);

  return (
    <button
      onClick={() => setDark(prev => !prev)}
      className="fixed top-4 right-4 z-50 bg-gray-800 dark:bg-white text-white dark:text-gray-800 p-2 rounded-full shadow hover:scale-105 transition"
      title="Toggle theme"
    >
      {dark ? <FiMoon /> : <FiSun />}
    </button>
  );
}
