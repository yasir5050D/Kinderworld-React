import { create } from 'zustand';
import { getApiErrorMessage, teachersApi } from '../admin/api/adminApi';

const defaultPageSize = 6;

function createInitialForm() {
    return {
        fullName: '',
        designation: '',
        bio: '',
        photo: null,
    };
}

export const teacherAdminDefaultPageSize = defaultPageSize;

export const useTeacherAdminStore = create((set, get) => ({
    items: [],
    totalItems: 0,
    isLoading: true,
    isSubmitting: false,
    currentPage: 1,
    pageSize: defaultPageSize,
    searchTerm: '',
    startDate: '',
    endDate: '',
    isModalOpen: false,
    editingItem: null,
    form: createInitialForm(),
    setItems: (items) => set({ items }),
    setIsLoading: (isLoading) => set({ isLoading }),
    setIsSubmitting: (isSubmitting) => set({ isSubmitting }),
    setCurrentPage: (currentPage) => set({ currentPage }),
    setPageSize: (pageSize) => {
        const parsed = Number(pageSize) || defaultPageSize;
        set({ pageSize: parsed, currentPage: 1 });
    },
    setFilterField: (field, value) => set({ [field]: value, currentPage: 1 }),
    resetFilters: () =>
        set({
            searchTerm: '',
            startDate: '',
            endDate: '',
            currentPage: 1,
        }),
    setField: (field, value) =>
        set((state) => ({
            form: {
                ...state.form,
                [field]: value,
            },
        })),
    openCreateDialog: () =>
        set({
            editingItem: null,
            form: createInitialForm(),
            isModalOpen: true,
        }),
    openEditDialog: (item) =>
        set({
            editingItem: item,
            form: {
                fullName: item?.fullName || '',
                designation: item?.designation || '',
                bio: item?.bio || '',
                photo: null,
            },
            isModalOpen: true,
        }),
    closeModal: () => {
        if (get().isSubmitting) {
            return;
        }

        set({
            isModalOpen: false,
            editingItem: null,
            form: createInitialForm(),
        });
    },
    syncCurrentPage: (totalItems) => {
        const { items, currentPage, pageSize } = get();
        const safeTotalItems = Number.isFinite(totalItems) ? totalItems : items.length;
        const totalPages = Math.max(1, Math.ceil(safeTotalItems / pageSize));
        if (currentPage > totalPages) {
            set({ currentPage: totalPages });
        }
    },
    reset: () =>
        set({
            items: [],
            totalItems: 0,
            isLoading: true,
            isSubmitting: false,
            currentPage: 1,
            pageSize: defaultPageSize,
            searchTerm: '',
            startDate: '',
            endDate: '',
            isModalOpen: false,
            editingItem: null,
            form: createInitialForm(),
        }),
    loadItems: async () => {
        const { currentPage, pageSize, searchTerm, startDate, endDate } = get();
        set({ isLoading: true });
        try {
            const response = await teachersApi.list({
                searchTerm: searchTerm || undefined,
                startDate: startDate || undefined,
                endDate: endDate || undefined,
                page: currentPage,
                pageSize,
            });

            if (Array.isArray(response)) {
                set({ items: response, totalItems: response.length });
                get().syncCurrentPage(response.length);
                return { ok: true };
            }

            const nextItems = Array.isArray(response?.items) ? response.items : [];
            const nextTotalItems = Number(response?.totalItems);
            const nextPage = Number(response?.page);
            const nextPageSize = Number(response?.pageSize);

            set({
                items: nextItems,
                totalItems: Number.isFinite(nextTotalItems) ? nextTotalItems : nextItems.length,
                currentPage: Number.isFinite(nextPage) && nextPage > 0 ? nextPage : currentPage,
                pageSize: Number.isFinite(nextPageSize) && nextPageSize > 0 ? nextPageSize : pageSize,
            });
            return { ok: true };
        } catch (error) {
            return { ok: false, error: getApiErrorMessage(error) };
        } finally {
            set({ isLoading: false });
        }
    },
    saveItem: async () => {
        const { form, editingItem } = get();
        set({ isSubmitting: true });

        try {
            const payload = new FormData();
            payload.append('fullName', form.fullName.trim());
            payload.append('designation', form.designation.trim());
            payload.append('bio', (form.bio || '').trim());
            if (form.photo) {
                payload.append('photo', form.photo);
            }

            const mode = editingItem ? 'update' : 'create';
            if (editingItem) {
                await teachersApi.update(editingItem.id, payload);
            } else {
                await teachersApi.create(payload);
            }

            set({
                isModalOpen: false,
                editingItem: null,
                form: createInitialForm(),
            });
            await get().loadItems();

            return { ok: true, mode };
        } catch (error) {
            return { ok: false, error: getApiErrorMessage(error) };
        } finally {
            set({ isSubmitting: false });
        }
    },
    deleteItemById: async (id) => {
        try {
            await teachersApi.remove(id);
            await get().loadItems();
            return { ok: true };
        } catch (error) {
            return { ok: false, error: getApiErrorMessage(error) };
        }
    },
}));
