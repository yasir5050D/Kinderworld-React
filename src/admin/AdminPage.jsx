import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import GalleryAdmin from './modules/GalleryAdmin';
import GalleryCategoriesAdmin from './modules/GalleryCategoriesAdmin';
import TeachersAdmin from './modules/TeachersAdmin';
import NotificationsAdmin from './modules/NotificationsAdmin';
import NotificationTypesAdmin from './modules/NotificationTypesAdmin';
import AdminSidebar from './components/AdminSidebar';
import AdminHeader from './components/AdminHeader';
import AdminMainContent from './components/AdminMainContent';
import AdminOverview from './components/AdminOverview';
import { useAdminUiStore } from '../store/adminUiStore';
import { useAuthStore } from '../store/authStore';
import { confirmAction, showInfo, showSuccess } from './utils/alerts';
import { adminNavigation, getLeafNavigationItems } from './config/navigation';

const mobileTabs = getLeafNavigationItems();

export default function AdminPage() {
  const navigate = useNavigate();
  const activeTab = useAdminUiStore((state) => state.activeTab);
  const setActiveTab = useAdminUiStore((state) => state.setActiveTab);
  const isSidebarCollapsed = useAdminUiStore((state) => state.isSidebarCollapsed);
  const isDarkMode = useAdminUiStore((state) => state.isDarkMode);
  const isSearchVisible = useAdminUiStore((state) => state.isSearchVisible);
  const isProfileMenuOpen = useAdminUiStore((state) => state.isProfileMenuOpen);
  const searchQuery = useAdminUiStore((state) => state.searchQuery);
  const expandedMenus = useAdminUiStore((state) => state.expandedMenus);
  const toggleSidebar = useAdminUiStore((state) => state.toggleSidebar);
  const toggleDarkMode = useAdminUiStore((state) => state.toggleDarkMode);
  const toggleSearchVisible = useAdminUiStore((state) => state.toggleSearchVisible);
  const toggleProfileMenu = useAdminUiStore((state) => state.toggleProfileMenu);
  const toggleMenu = useAdminUiStore((state) => state.toggleMenu);
  const setProfileMenuOpen = useAdminUiStore((state) => state.setProfileMenuOpen);
  const setSearchQuery = useAdminUiStore((state) => state.setSearchQuery);
  const resetAdminUi = useAdminUiStore((state) => state.reset);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const profileName = user?.fullName || user?.username || 'Admin';

  const activeView = useMemo(() => {
    switch (activeTab) {
      case 'gallery':
      case 'gallery-items':
        return <GalleryAdmin />;
      case 'gallery-categories':
        return <GalleryCategoriesAdmin />;
      case 'teachers':
        return <TeachersAdmin />;
      case 'notifications':
      case 'notifications-items':
        return <NotificationsAdmin />;
      case 'notification-types':
        return <NotificationTypesAdmin />;
      default:
        return <AdminOverview onNavigateTab={setActiveTab} isDarkMode={isDarkMode} />;
    }
  }, [activeTab, isDarkMode, setActiveTab]);

  function closeProfileMenu() {
    setProfileMenuOpen(false);
  }

  async function handleLogout() {
    const confirmed = await confirmAction({
      title: 'Logout?',
      text: 'Your admin session will be ended.',
      confirmText: 'Logout',
      icon: 'warning',
    });

    if (!confirmed) {
      return;
    }

    closeProfileMenu();
    logout();
    resetAdminUi();
    await showSuccess('You have been logged out.', 'Session Ended');
    navigate('/admin/login', { replace: true });
  }

  async function handleSearchSubmit(event) {
    event.preventDefault();
    const normalized = searchQuery.trim().toLowerCase();
    if (!normalized) {
      await showInfo('Type a module name like gallery items, categories, staff or notifications.', 'Search');
      return;
    }

    const foundTab = mobileTabs.find((tab) => tab.label.toLowerCase().includes(normalized) || tab.key.includes(normalized));
    if (!foundTab) {
      await showInfo('No module matched your search.', 'Search');
      return;
    }

    setActiveTab(foundTab.key);
    setSearchQuery('');
  }

  async function handleProfileAction(actionKey) {
    if (actionKey === 'overview') {
      setActiveTab('overview');
      closeProfileMenu();
      return;
    }

    if (actionKey === 'profile') {
      await showInfo('Profile settings module can be added next.', 'Profile');
      closeProfileMenu();
      return;
    }

    if (actionKey === 'issues') {
      await showInfo('Issue tracking is not configured yet.', 'Issues');
      closeProfileMenu();
      return;
    }

    if (actionKey === 'projects') {
      setActiveTab('gallery-items');
      closeProfileMenu();
      return;
    }

    if (actionKey === 'accounts') {
      await showInfo('Multi-account switch can be connected here.', 'Accounts');
      return;
    }

    if (actionKey === 'mode') {
      toggleDarkMode();
      return;
    }

    if (actionKey === 'theme') {
      await showInfo('Purple is the active admin accent theme.', 'Theme');
      return;
    }

    if (actionKey === 'language') {
      await showInfo('English is the active language.', 'Language');
    }
  }

  return (
    <div className={`h-screen overflow-hidden ${isDarkMode ? 'bg-slate-950' : 'bg-[#f3f5f7]'}`}>
      <div className="mx-auto h-full w-full max-w-[1600px]">
        <div className="relative h-full">
          <AdminSidebar
            navigation={adminNavigation}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            isSidebarCollapsed={isSidebarCollapsed}
            isDarkMode={isDarkMode}
            toggleSidebar={toggleSidebar}
            expandedMenus={expandedMenus}
            toggleMenu={toggleMenu}
          />

          <div
            className={`h-full transition-[padding-left] duration-300 ${isSidebarCollapsed ? 'xl:pl-[84px]' : 'xl:pl-[248px]'}`}
          >
            <div className="flex h-full flex-col px-3 pb-3 pt-3 md:px-5 md:pb-5">
              <AdminHeader
                isDarkMode={isDarkMode}
                isSearchVisible={isSearchVisible}
                searchQuery={searchQuery}
                profileName={profileName}
                user={user}
                isProfileMenuOpen={isProfileMenuOpen}
                setActiveTab={setActiveTab}
                toggleSearchVisible={toggleSearchVisible}
                toggleSidebar={toggleSidebar}
                toggleDarkMode={toggleDarkMode}
                toggleProfileMenu={toggleProfileMenu}
                handleProfileAction={handleProfileAction}
                handleLogout={handleLogout}
                handleSearchSubmit={handleSearchSubmit}
                setSearchQuery={setSearchQuery}
              />

              <AdminMainContent
                isDarkMode={isDarkMode}
                mobileTabs={mobileTabs}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                activeView={activeView}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
