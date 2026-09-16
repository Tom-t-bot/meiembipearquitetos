"use client";

function toggle() {
  const next = !document.documentElement.classList.contains("dark");
  document.documentElement.classList.toggle("dark", next);
  try {
    localStorage.setItem("theme", next ? "dark" : "light");
  } catch {}
}

export default function ThemeToggle() {
  return (
    <button
      onClick={toggle}
      aria-label="Alternar modo claro/escuro"
      className="flex h-8 w-8 items-center justify-center text-foreground"
    >
      {/* Sun: shown in light mode, hidden in dark mode */}
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 dark:hidden">
        <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.6" />
        <path
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          d="M12 2.5v2M12 19.5v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2.5 12h2M19.5 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"
        />
      </svg>
      {/* Moon: hidden in light mode, shown in dark mode */}
      <svg viewBox="0 0 24 24" fill="none" className="hidden h-5 w-5 dark:block">
        <path
          fill="currentColor"
          d="M20.4 14.7A8.5 8.5 0 1 1 9.3 3.6a7 7 0 0 0 11.1 11.1Z"
        />
      </svg>
    </button>
  );
}
