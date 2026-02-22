import { create } from 'zustand';
import { galleryApi, galleryCategoriesApi, getApiErrorMessage } from '../admin/api/adminApi';

const defaultPageSize = 6;

function createInitialForm(defaultCategory = '') {
  return {
    title: '',
    description: '',
    category: defaultCategory,
    mediaType: 'image',
    file: null,
  };
}

export const galleryAdminDefaultPageSize = defaultPageSize;

export const useGalleryAdminStore = create((set, get) => ({
  items: [],
  totalItems: 0,
  categories: [],
  isLoading: true,
  isSubmitting: false,
  isCategorySubmitting: false,
  currentPage: 1,
  pageSize: defaultPageSize,
  searchTerm: '',
  startDate: '',
  endDate: '',
  isModalOpen: false,
  isCategoryModalOpen: false,
  editingItem: null,
  editingCategory: null,
  categoryFormName: '',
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
    const defaultCategory = get().categories[0]?.name || '';
    set({
      editingItem: null,
      form: createInitialForm(defaultCategory),
      isModalOpen: true,
    });
  },
  openEditDialog: (item) =>
    set({
      editingItem: item,
      form: {
        title: item?.title || '',
        description: item?.description || '',
        category: item?.category || '',
        mediaType: item?.mediaType || 'image',
        file: null,
      },
      isModalOpen: true,
    }),
  closeModal: () => {
    if (get().isSubmitting) {
      return;
    }

    const defaultCategory = get().categories[0]?.name || '';
    set({
      isModalOpen: false,
      editingItem: null,
      form: createInitialForm(defaultCategory),
    });
  },
  setCategoryFormName: (categoryFormName) => set({ categoryFormName }),
  openCreateCategoryDialog: () =>
    set({
      editingCategory: null,
      categoryFormName: '',
      isCategoryModalOpen: true,
    }),
  openEditCategoryDialog: (category) =>
    set({
      editingCategory: category,
      categoryFormName: category?.name || '',
      isCategoryModalOpen: true,
    }),
  closeCategoryModal: () => {
    if (get().isCategorySubmitting) {
      return;
    }

    set({
      isCategoryModalOpen: false,
      editingCategory: null,
      categoryFormName: '',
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
      categories: [],
      isLoading: true,
      isSubmitting: false,
      isCategorySubmitting: false,
      currentPage: 1,
      pageSize: defaultPageSize,
      searchTerm: '',
      startDate: '',
      endDate: '',
      isModalOpen: false,
      isCategoryModalOpen: false,
      editingItem: null,
      editingCategory: null,
      categoryFormName: '',
      form: createInitialForm(),
    }),
  loadItems: async () => {
    const { currentPage, pageSize, searchTerm, startDate, endDate } = get();
    set({ isLoading: true });
    try {
      const response = await galleryApi.list({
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
  loadCategories: async () => {
    try {
      const response = await galleryCategoriesApi.list();
      const categories = Array.isArray(response) ? response : [];
      set((state) => {
        const defaultCategory = categories[0]?.name || '';
        const shouldAssignDefault = !state.form.category && !state.editingItem;
        return {
          categories,
          form: shouldAssignDefault
            ? {
                ...state.form,
                category: defaultCategory,
              }
            : state.form,
        };
      });
      return { ok: true };
    } catch (error) {
      return { ok: false, error: getApiErrorMessage(error) };
    }
  },
  saveCategory: async () => {
    const { categoryFormName, editingCategory } = get();
    const name = categoryFormName.trim();
    if (!name) {
      return { ok: false, error: 'Category name is required.' };
    }

    set({ isCategorySubmitting: true });
    try {
      const mode = editingCategory ? 'update' : 'create';
      if (editingCategory) {
        await galleryCategoriesApi.update(editingCategory.id, { name });
      } else {
        await galleryCategoriesApi.create({ name });
      }

      await get().loadCategories();
      set((state) => ({
        isCategoryModalOpen: false,
        editingCategory: null,
        categoryFormName: '',
        form:
          state.form.category === (editingCategory?.name || '')
            ? {
                ...state.form,
                category: name,
              }
            : state.form,
      }));

      return { ok: true, mode };
    } catch (error) {
      return { ok: false, error: getApiErrorMessage(error) };
    } finally {
      set({ isCategorySubmitting: false });
    }
  },
  deleteCategoryById: async (id) => {
    try {
      await galleryCategoriesApi.remove(id);
      await get().loadCategories();
      set((state) => {
        const stillExists = state.categories.some((category) => category.name === state.form.category);
        return stillExists
          ? {}
          : {
              form: {
                ...state.form,
                category: state.categories[0]?.name || '',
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
      payload.append('description', (form.description || '').trim());
      payload.append('category', form.category.trim());
      payload.append('mediaType', form.mediaType.trim());
      if (form.file) {
        payload.append('file', form.file);
      }

      const mode = editingItem ? 'update' : 'create';
      if (editingItem) {
        await galleryApi.update(editingItem.id, payload);
      } else {
        await galleryApi.create(payload);
      }

      const defaultCategory = get().categories[0]?.name || '';
      set({
        isModalOpen: false,
        editingItem: null,
        form: createInitialForm(defaultCategory),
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
      await galleryApi.remove(id);
      await get().loadItems();
      return { ok: true };
    } catch (error) {
      return { ok: false, error: getApiErrorMessage(error) };
    }
  },
}));
