function Header({ theme, onToggleTheme }) {
  return (
    <header className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-primary)] text-xl text-white">
            $
          </div>

          <div>
            <h1 className="text-lg font-bold">مدیریت هزینه‌ها</h1>

            <p className="text-xs text-slate-500 dark:text-[var(--color-text-muted)]">
              مدیریت هوشمند درآمد و مخارج
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={`تغییر به پوسته ${theme === "light" ? "تاریک" : "روشن"}`}
          className="rounded-xl border border-[var(--color-border)] px-4 py-2 text-sm font-medium transition hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-700"
        >
          {theme === "light" ? "🌙 حالت تاریک" : "☀️ حالت روشن"}
        </button>
      </div>
    </header>
  );
}

export default Header;
