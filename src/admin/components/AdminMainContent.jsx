export default function AdminMainContent({
  isDarkMode,
  mobileTabs,
  activeTab,
  setActiveTab,
  activeView,
}) {
  return (
    <section className="mt-4 min-h-0 flex flex-1 flex-col overflow-hidden">
      <div className="min-h-0 flex flex-1 flex-col overflow-y-auto scrollbar-hide">
        <nav className="mb-4 flex gap-2 overflow-x-auto xl:hidden">
          {mobileTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                title={tab.label}
                aria-label={tab.label}
                className={`inline-flex h-9 w-9 items-center justify-center whitespace-nowrap rounded-full text-sm font-semibold transition ${
                  isActive
                    ? 'bg-emerald-500 text-white'
                    : isDarkMode
                      ? 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                      : 'bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon size={16} />
              </button>
            );
          })}
        </nav>

        <div className="mb-5" />
        <main className="min-h-0 flex-1">{activeView}</main>
      </div>
    </section>
  );
}
