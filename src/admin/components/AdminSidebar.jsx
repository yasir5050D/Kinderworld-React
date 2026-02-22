import { ChevronDown, ChevronLeft, ChevronRight, Leaf } from 'lucide-react';

export default function AdminSidebar({
  navigation,
  activeTab,
  setActiveTab,
  isSidebarCollapsed,
  isDarkMode,
  toggleSidebar,
  expandedMenus,
  toggleMenu,
}) {
  return (
    <aside
      className={`absolute inset-y-0 left-0 z-30 hidden border-r xl:flex xl:flex-col ${
        isSidebarCollapsed ? 'w-[84px]' : 'w-[248px]'
      } ${isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'}`}
    >
      <div
        className={`flex h-[76px] items-center gap-3 border-b px-4 ${
          isDarkMode ? 'border-slate-800' : 'border-slate-200'
        }`}
      >
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <Leaf size={18} />
        </span>
        {!isSidebarCollapsed ? (
          <div className="min-w-0 flex-1">
            <p className={`font-maven-pro text-lg font-bold ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
              Kinderworld
            </p>
            <p className={`text-xs font-semibold ${isDarkMode ? 'text-slate-300' : 'text-slate-500'}`}>
              Admin System
            </p>
          </div>
        ) : null}
        <button
          type="button"
          onClick={toggleSidebar}
          className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition ${
            isDarkMode
              ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
          } ${isSidebarCollapsed ? 'ml-auto' : ''}`}
          aria-label={isSidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          title={isSidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {isSidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        <nav className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const hasChildren = Array.isArray(item.children) && item.children.length > 0;
            const hasActiveChild = hasChildren ? item.children.some((child) => child.key === activeTab) : false;
            const isActive = activeTab === item.key || hasActiveChild;
            const isExpanded = expandedMenus[item.key] ?? false;

            if (!hasChildren) {
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveTab(item.key)}
                  title={item.label}
                  aria-label={item.label}
                  className={`w-full rounded-xl px-2 py-2.5 text-left transition ${
                    isActive
                      ? 'bg-emerald-500 text-white'
                      : isDarkMode
                        ? 'text-slate-200 hover:bg-slate-800'
                        : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className={`flex items-center ${isSidebarCollapsed ? 'justify-center' : 'gap-2.5'}`}>
                    <Icon size={18} />
                    {!isSidebarCollapsed ? <span className="text-sm font-semibold">{item.label}</span> : null}
                  </span>
                </button>
              );
            }

            if (isSidebarCollapsed) {
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveTab(item.children[0].key)}
                  title={item.label}
                  aria-label={item.label}
                  className={`w-full rounded-xl px-2 py-2.5 text-left transition ${
                    isActive
                      ? 'bg-emerald-500 text-white'
                      : isDarkMode
                        ? 'text-slate-200 hover:bg-slate-800'
                        : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="flex items-center justify-center">
                    <Icon size={18} />
                  </span>
                </button>
              );
            }

            return (
              <div key={item.key} className="space-y-1">
                <div
                  className={`flex items-center rounded-xl px-2 py-1 ${
                    isActive
                      ? isDarkMode
                        ? 'bg-slate-800 text-slate-100'
                        : 'bg-emerald-50 text-emerald-700'
                      : isDarkMode
                        ? 'text-slate-200'
                        : 'text-slate-700'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveTab(item.children[0].key)}
                    title={item.label}
                    aria-label={item.label}
                    className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                  >
                    <Icon size={18} />
                    <span className="truncate text-sm font-semibold">{item.label}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleMenu(item.key)}
                    title={isExpanded ? `Collapse ${item.label}` : `Expand ${item.label}`}
                    aria-label={isExpanded ? `Collapse ${item.label}` : `Expand ${item.label}`}
                    className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition ${
                      isDarkMode ? 'hover:bg-slate-700' : 'hover:bg-slate-200/70'
                    }`}
                  >
                    <ChevronDown size={15} className={`transition ${isExpanded ? 'rotate-180' : ''}`} />
                  </button>
                </div>

                {isExpanded ? (
                  <div className="space-y-1 pl-8">
                    {item.children.map((child) => {
                      const ChildIcon = child.icon;
                      const isChildActive = activeTab === child.key;
                      return (
                        <button
                          key={child.key}
                          type="button"
                          onClick={() => setActiveTab(child.key)}
                          title={child.label}
                          aria-label={child.label}
                          className={`w-full rounded-lg px-2 py-2 text-left transition ${
                            isChildActive
                              ? 'bg-emerald-500 text-white'
                              : isDarkMode
                                ? 'text-slate-300 hover:bg-slate-800'
                                : 'text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <ChildIcon size={15} />
                            <span className="text-xs font-semibold">{child.label}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
