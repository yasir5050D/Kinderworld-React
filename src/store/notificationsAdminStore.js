import { create } from 'zustand';
import { getApiErrorMessage, notificationsApi, notificationTypesApi } from '../admin/api/adminApi';

const defaultPageSize = 8;

function toDateInputValue(value) {
  if (!value) {
    return new Date().toISOString().slice(0, 10);
  }

  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return new Date().toISOString().slice(0, 10);
  }

  return parsed.toISOString().slice(0, 10);
}

function createInitialForm(defaultType = '') {
  return {
    title: '',
    type: defaultType,
    content: '',
    publishedOn: new Date().toISOString().slice(0, 10),
    isActive: true,
    file: null,
  };
}

export const notificationsAdminDefaultPageSize = defaultPageSize;

export const useNotificationsAdminStore = create((set, get) => ({
  items: [],
  totalItems: 0,
  types: [],
  isLoading: true,
  isSubmitting: false,
  isTypeSubmitting: false,
  currentPage: 1,
  pageSize: defaultPageSize,
  searchTerm: '',
  startDate: '',
  endDate: '',
  isModalOpen: false,
  isTypeModalOpen: false,
  editingItem: null,
  editingType: null,
  typeFormName: '',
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
  openCreateDialog: () => {
    const defaultType = get().types[0]?.name || 'Notification';
    set({
      editingItem: null,
      form: createInitialForm(defaultType),
      isModalOpen: true,
    });
  },
  openEditDialog: (item) =>
    set({
      editingItem: item,
      form: {
        title: item?.title || '',
        type: item?.type || '',
        content: item?.content || '',
        publishedOn: toDateInputValue(item?.publishedOn),
        isActive: !!item?.isActive,
        file: null,
      },
      isModalOpen: true,
    }),
  closeModal: () => {
    if (get().isSubmitting) {
      return;
    }

    const defaultType = get().types[0]?.name || 'Notification';
    set({
      isModalOpen: false,
      editingItem: null,
      form: createInitialForm(defaultType),
    });
  },
  setTypeFormName: (typeFormName) => set({ typeFormName }),
  openCreateTypeDialog: () =>
    set({
      editingType: null,
      typeFormName: '',
      isTypeModalOpen: true,
    }),
  openEditTypeDialog: (type) =>
    set({
      editingType: type,
      typeFormName: type?.name || '',
      isTypeModalOpen: true,
    }),
  closeTypeModal: () => {
    if (get().isTypeSubmitting) {
      return;
    }

    set({
      isTypeModalOpen: false,
      editingType: null,
      typeFormName: '',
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
      types: [],
      isLoading: true,
      isSubmitting: false,
      isTypeSubmitting: false,
      currentPage: 1,
      pageSize: defaultPageSize,
      searchTerm: '',
      startDate: '',
      endDate: '',
      isModalOpen: false,
      isTypeModalOpen: false,
      editingItem: null,
      editingType: null,
      typeFormName: '',
      form: createInitialForm(),
    }),
  loadItems: async () => {
    const { currentPage, pageSize, searchTerm, startDate, endDate } = get();
    set({ isLoading: true });
    try {
      const response = await notificationsApi.list({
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
  loadTypes: async () => {
    try {
      const response = await notificationTypesApi.list();
      const types = Array.isArray(response) ? response : [];
      set((state) => {
        const defaultType = types[0]?.name || 'Notification';
        const shouldAssignDefault = !state.form.type && !state.editingItem;
        return {
          types,
          form: shouldAssignDefault
            ? {
                ...state.form,
                type: defaultType,
              }
            : state.form,
        };
      });
      return { ok: true };
    } catch (error) {
      return { ok: false, error: getApiErrorMessage(error) };
    }
  },
  saveType: async () => {
    const { typeFormName, editingType } = get();
    const name = typeFormName.trim();
    if (!name) {
      return { ok: false, error: 'Type name is required.' };
    }

    set({ isTypeSubmitting: true });
    try {
      const mode = editingType ? 'update' : 'create';
      if (editingType) {
        await notificationTypesApi.update(editingType.id, { name });
      } else {
        await notificationTypesApi.create({ name });
      }

      await get().loadTypes();
      set((state) => ({
        isTypeModalOpen: false,
        editingType: null,
        typeFormName: '',
        form:
          state.form.type === (editingType?.name || '')
            ? {
                ...state.form,
                type: name,
              }
            : state.form,
      }));

      return { ok: true, mode };
    } catch (error) {
      return { ok: false, error: getApiErrorMessage(error) };
    } finally {
      set({ isTypeSubmitting: false });
    }
  },
  deleteTypeById: async (id) => {
    try {
      await notificationTypesApi.remove(id);
      await get().loadTypes();
      set((state) => {
        const stillExists = state.types.some((type) => type.name === state.form.type);
        return stillExists
          ? {}
          : {
              form: {
                ...state.form,
                type: state.types[0]?.name || 'Notification',
              },
            };
      });
      return { ok: true };
    } catch (error) {
      return { ok: false, error: getApiErrorMessage(error) };
    }
  },
  saveItem: async () => {
    const { form, editingItem } = get();
    set({ isSubmitting: true });

    try {
      const payload = new FormData();
      payload.append('title', form.title.trim());
      payload.append('type', form.type.trim());
      payload.append('content', form.content.trim());
      payload.append('publishedOn', form.publishedOn);
      payload.append('isActive', String(form.isActive));
      if (form.file) {
        payload.append('file', form.file);
      }

      const mode = editingItem ? 'update' : 'create';
      if (editingItem) {
        await notificationsApi.update(editingItem.id, payload);
      } else {
        await notificationsApi.create(payload);
      }

      const defaultType = get().types[0]?.name || 'Notification';
      set({
        isModalOpen: false,
        editingItem: null,
        form: createInitialForm(defaultType),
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
      await notificationsApi.remove(id);
      await get().loadItems();
      return { ok: true };
    } catch (error) {
      return { ok: false, error: getApiErrorMessage(error) };
    }
  },
}));
