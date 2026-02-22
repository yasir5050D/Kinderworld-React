import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const parentByTab = {
  'gallery-items': 'gallery',
  'gallery-categories': 'gallery',
  'notifications-items': 'notifications',
  'notification-types': 'notifications',
};

function withActiveTab(state, tab) {
  const parentKey = parentByTab[tab];
  if (!parentKey) {
    return { activeTab: tab };
  }

  return {
    activeTab: tab,
    expandedMenus: {
      ...state.expandedMenus,
      [parentKey]: true,
    },
  };
}

export const useAdminUiStore = create(
  persist(
    (set) => ({
      activeTab: 'overview',
      isSidebarCollapsed: false,
      isDarkMode: false,
      isSearchVisible: false,
      isProfileMenuOpen: false,
      isImagePreviewOpen: false,
      imagePreviewUrl: '',
      imagePreviewTitle: '',
      searchQuery: '',
      expandedMenus: {
        gallery: true,
        notifications: true,
      },
      setActiveTab: (tab) => set((state) => withActiveTab(state, tab)),
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      setProfileMenuOpen: (isProfileMenuOpen) => set({ isProfileMenuOpen }),
      openImagePreview: (imageUrl, imagePreviewTitle = 'Image Preview') =>
        set({
          isImagePreviewOpen: true,
          imagePreviewUrl: imageUrl || '',
          imagePreviewTitle,
        }),
      closeImagePreview: () =>
        set({
          isImagePreviewOpen: false,
          imagePreviewUrl: '',
          imagePreviewTitle: '',
        }),
      toggleProfileMenu: () => set((state) => ({ isProfileMenuOpen: !state.isProfileMenuOpen })),
      toggleSidebar: () => set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),
      toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
      toggleSearchVisible: () => set((state) => ({ isSearchVisible: !state.isSearchVisible })),
      toggleMenu: (menuKey) =>
        set((state) => ({
          expandedMenus: {
            ...state.expandedMenus,
            [menuKey]: !state.expandedMenus[menuKey],
          },
        })),
      reset: () =>
        set((state) => ({
          activeTab: 'overview',
          isSidebarCollapsed: false,
          isDarkMode: state.isDarkMode,
          isSearchVisible: false,
          isProfileMenuOpen: false,
          isImagePreviewOpen: false,
          imagePreviewUrl: '',
          imagePreviewTitle: '',
          searchQuery: '',
          expandedMenus: {
            gallery: true,
            notifications: true,
          },
        })),
    }),
    {
      name: 'admin-ui-store',
      partialize: (state) => ({ isDarkMode: state.isDarkMode }),
    },
  ),
);
