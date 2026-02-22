import {
  Bell,
  ChevronDown,
  ChevronRight,
  LogOut,
  Search,
  Sun,
} from 'lucide-react';
import TooltipIconButton from './TooltipIconButton';

export default function AdminHeader({
  isDarkMode,
  isSearchVisible,
  searchQuery,
  profileName,
  user,
  isProfileMenuOpen,
  setActiveTab,
  toggleSearchVisible,
  toggleSidebar,
  toggleDarkMode,
  toggleProfileMenu,
  handleProfileAction,
  handleLogout,
  handleSearchSubmit,
  setSearchQuery,
}) {
  return (
    <header
      className={`shrink-0 rounded-[22px] border px-4 py-3 shadow-sm md:px-6 ${
        isDarkMode ? 'border-slate-700 bg-slate-900' : 'border-slate-200/80 bg-white'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 md:gap-5">
          <div className="flex items-center gap-2">
            {/* <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <Leaf size={18} />
            </span> */}
            {/* <p className={`font-maven-pro text-xl font-bold tracking-wide ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
              KINDERDOT
            </p> */}
          </div>
          {/* <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              isDarkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-500'
            }`}
          >
            Admin v1.0
          </span> */}
        </div>

        <div className="flex items-center gap-1 md:gap-2">
         
          
          <TooltipIconButton
            label="Notifications"
            onClick={() => setActiveTab('notifications-items')}
            className={
              isDarkMode
                ? 'border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white'
                : 'border-slate-300 bg-white text-slate-500 hover:bg-slate-100 hover:text-slate-700'
            }
          >
            <Bell size={18} />
          </TooltipIconButton>
    
          <div className="relative ml-1">
            <button
              type="button"
              onClick={toggleProfileMenu}
              title="Profile Menu"
              aria-label="Profile Menu"
              className={`inline-flex items-center gap-2 rounded-full px-2 py-1.5 transition ${
                isDarkMode
                  ? 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
              }`}
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-200 font-semibold text-emerald-700">
                {profileName.charAt(0).toUpperCase()}
              </span>
              <span className={`hidden text-sm font-semibold sm:inline ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>
                {profileName}
              </span>
              <ChevronDown size={14} className={`${isProfileMenuOpen ? 'rotate-180' : ''} transition`} />
            </button>

            {isProfileMenuOpen ? (
              <div
                className={`absolute right-0 top-12 z-50 w-[320px] overflow-hidden rounded-[30px] border p-4 shadow-2xl ${
                  isDarkMode ? 'border-slate-700 bg-slate-900' : 'border-slate-200 bg-[#f7f7f8]'
                }`}
              >
                <div className="pb-3 text-center">
                  <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-200 text-xl font-bold text-emerald-700">
                    {profileName.charAt(0).toUpperCase()}
                  </span>
                  <p className={`mt-3 text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-700'}`}>
                    {profileName}
                  </p>
                  <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    {user?.username || 'admin@kinderworld.local'}
                  </p>
                </div>

                <div className={`mb-3 rounded-2xl px-3 py-2 ${isDarkMode ? 'bg-slate-800' : 'bg-slate-200/60'}`}>
              
                </div>

                <div className="space-y-1 pt-3">
                  <MenuRow
                    icon={Sun}
                    label="Mode"
                    value={isDarkMode ? 'Dark' : 'Light'}
                    onClick={() => handleProfileAction('mode')}
                    isDarkMode={isDarkMode}
                  />
              
                </div>

                <div className="mt-4 flex justify-center">
                  <TooltipIconButton
                    label="Logout"
                    variant="danger"
                    onClick={handleLogout}
                  >
                    <LogOut size={15} />
                  </TooltipIconButton>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {isSearchVisible ? (
        <form className="mt-3 flex gap-2" onSubmit={handleSearchSubmit}>
          <input
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search tab: overview, gallery items, categories, staff, notifications"
            className={`w-full rounded-xl border px-3 py-2 text-sm outline-none ${
              isDarkMode
                ? 'border-slate-700 bg-slate-800 text-slate-100 placeholder:text-slate-400'
                : 'border-slate-300 bg-white text-slate-800 placeholder:text-slate-400'
            }`}
          />
          <button
            type="submit"
            title="Run Search"
            aria-label="Run Search"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 text-white hover:bg-emerald-600"
          >
            <Search size={16} />
          </button>
        </form>
      ) : null}
    </header>
  );
}

function MenuRow({ icon: Icon, label, value, onClick, isDarkMode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      className={`flex w-full items-center justify-between rounded-xl px-2 py-2 text-left transition ${
        isDarkMode ? 'text-slate-200 hover:bg-slate-800' : 'text-slate-700 hover:bg-slate-200/60'
      }`}
    >
      <span className="inline-flex items-center gap-2.5">
        <Icon size={18} />
        <span className="text-sm font-semibold">{label}</span>
      </span>
      <span className="inline-flex items-center gap-2">
        {value ? (
          <span
            className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
              isDarkMode
                ? 'border-slate-600 bg-slate-800 text-slate-200'
                : 'border-slate-300 bg-white text-slate-600'
            }`}
          >
            {value}
          </span>
        ) : null}
        <ChevronRight size={15} />
      </span>
    </button>
  );
}
