import { create } from 'zustand';
import {
    publicGalleryApi,
    publicTeachersApi,
    publicNotificationsApi,
    getPublicErrorMessage
} from '../api/publicApi';

export const usePublicStore = create((set, get) => ({
    // Gallery State
    galleryItems: [],
    galleryCategories: [],
    isGalleryLoading: false,
    galleryError: null,

    // Teachers State
    teacherItems: [],
    isTeachersLoading: false,
    teachersError: null,

    // Notifications State
    notifications: [],
    isNotificationsLoading: false,
    notificationsError: null,

    // Actions
    fetchGalleryItems: async (params = {}) => {
        if (get().isGalleryLoading) return;
        set({ isGalleryLoading: true, galleryError: null });
        try {
            const response = await publicGalleryApi.list(params);
            const items = Array.isArray(response) ? response : (response.items || []);
            set({ galleryItems: items });
        } catch (error) {
            set({ galleryError: getPublicErrorMessage(error) });
        } finally {
            set({ isGalleryLoading: false });
        }
    },

    fetchGalleryCategories: async () => {
        try {
            const response = await publicGalleryApi.listCategories();
            const categories = Array.isArray(response) ? response : [];
            set({ galleryCategories: categories });
        } catch (error) {
            console.error('Failed to fetch categories', error);
        }
    },

    fetchTeachers: async (params = {}) => {
        if (get().isTeachersLoading) return;
        set({ isTeachersLoading: true, teachersError: null });
        try {
            const response = await publicTeachersApi.list(params);
            const items = Array.isArray(response) ? response : (response.items || []);
            set({ teacherItems: items });
        } catch (error) {
            set({ teachersError: getPublicErrorMessage(error) });
        } finally {
            set({ isTeachersLoading: false });
        }
    },

    fetchNotifications: async () => {
        if (get().isNotificationsLoading) return;
        set({ isNotificationsLoading: true, notificationsError: null });
        try {
            const response = await publicNotificationsApi.list();
            const items = Array.isArray(response) ? response : (response.items || []);
            set({ notifications: items });
        } catch (error) {
            set({ notificationsError: getPublicErrorMessage(error) });
        } finally {
            set({ isNotificationsLoading: false });
        }
    }
}));
