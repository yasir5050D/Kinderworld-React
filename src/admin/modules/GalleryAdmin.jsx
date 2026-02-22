import { useEffect } from 'react';
import { CalendarDays, ImagePlus, PencilLine, Search, Trash2, XCircle } from 'lucide-react';
import { toAbsoluteUrl } from '../api/adminApi';
import ImagePreviewDialog from '../components/ImagePreviewDialog';
import ModalDialog from '../components/ModalDialog';
import TablePagination from '../components/TablePagination';
import TooltipIconButton from '../components/TooltipIconButton';
import { confirmAction, confirmDelete, showError, showInfo, showSuccess } from '../utils/alerts';
import { useGalleryAdminStore } from '../../store/galleryAdminStore';
import { useAdminUiStore } from '../../store/adminUiStore';

export default function GalleryAdmin() {
  const isDarkMode = useAdminUiStore((state) => state.isDarkMode);
  const isImagePreviewOpen = useAdminUiStore((state) => state.isImagePreviewOpen);
  const imagePreviewUrl = useAdminUiStore((state) => state.imagePreviewUrl);
  const imagePreviewTitle = useAdminUiStore((state) => state.imagePreviewTitle);
  const openImagePreview = useAdminUiStore((state) => state.openImagePreview);
  const closeImagePreview = useAdminUiStore((state) => state.closeImagePreview);
  const items = useGalleryAdminStore((state) => state.items);
  const totalItems = useGalleryAdminStore((state) => state.totalItems);
  const categories = useGalleryAdminStore((state) => state.categories);
  const isLoading = useGalleryAdminStore((state) => state.isLoading);
  const isSubmitting = useGalleryAdminStore((state) => state.isSubmitting);
  const currentPage = useGalleryAdminStore((state) => state.currentPage);
  const pageSize = useGalleryAdminStore((state) => state.pageSize);
  const searchTerm = useGalleryAdminStore((state) => state.searchTerm);
  const startDate = useGalleryAdminStore((state) => state.startDate);
  const endDate = useGalleryAdminStore((state) => state.endDate);
  const isModalOpen = useGalleryAdminStore((state) => state.isModalOpen);
  const editingItem = useGalleryAdminStore((state) => state.editingItem);
  const form = useGalleryAdminStore((state) => state.form);
  const setCurrentPage = useGalleryAdminStore((state) => state.setCurrentPage);
  const setPageSize = useGalleryAdminStore((state) => state.setPageSize);
  const setFilterField = useGalleryAdminStore((state) => state.setFilterField);
  const resetFilters = useGalleryAdminStore((state) => state.resetFilters);
  const setField = useGalleryAdminStore((state) => state.setField);
  const openCreateDialog = useGalleryAdminStore((state) => state.openCreateDialog);
  const openEditDialog = useGalleryAdminStore((state) => state.openEditDialog);
  const closeModal = useGalleryAdminStore((state) => state.closeModal);
  const loadItems = useGalleryAdminStore((state) => state.loadItems);
  const loadCategories = useGalleryAdminStore((state) => state.loadCategories);
  const saveItem = useGalleryAdminStore((state) => state.saveItem);
  const deleteItemById = useGalleryAdminStore((state) => state.deleteItemById);

  useEffect(() => {
    async function initialLoad() {
      const result = await loadItems();
      if (!result.ok) {
        await showError(result.error, 'Failed To Load Gallery');
      }
    }

    initialLoad();
  }, [currentPage, endDate, loadItems, pageSize, searchTerm, startDate]);

  useEffect(() => {
    async function initialCategoryLoad() {
      const result = await loadCategories();
      if (!result.ok) {
        await showError(result.error, 'Failed To Load Categories');
      }
    }

    initialCategoryLoad();
  }, [loadCategories]);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.title.trim()) {
      await showInfo('Please enter a title before submitting.', 'Title Required');
      return;
    }

    if (!form.category.trim()) {
      await showInfo('Please select a category before submitting.', 'Category Required');
      return;
    }

    if (!form.mediaType.trim()) {
      await showInfo('Please select a media type before submitting.', 'Media Type Required');
      return;
    }

    if (!editingItem && !form.file) {
      await showInfo('Please select an image or video file before submitting.', 'File Required');
      return;
    }

    if (editingItem && (editingItem.id === null || editingItem.id === undefined)) {
      await showError('Invalid gallery record selected. Please refresh and try again.', 'Update Failed');
      return;
    }

    if (!editingItem) {
      const confirmed = await confirmAction({
        title: 'Create gallery item?',
        text: 'A new gallery item will be created.',
        confirmText: 'Create',
        icon: 'question',
      });

      if (!confirmed) {
        return;
      }
    }

    const result = await saveItem();
    if (!result.ok) {
      await showError(result.error, 'Unable To Save Gallery Item');
      return;
    }

    await showSuccess(
      result.mode === 'update' ? 'Gallery item updated successfully.' : 'Gallery item created successfully.',
    );
  }

  async function handleDelete(item) {
    const confirmed = await confirmDelete(`"${item.title}"`);
    if (!confirmed) {
      return;
    }

    const result = await deleteItemById(item.id);
    if (!result.ok) {
      await showError(result.error, 'Delete Failed');
      return;
    }

    await showSuccess('Gallery item deleted successfully.');
  }

  return (
    <div className="space-y-5">
      <section
        className={`overflow-hidden rounded-[24px] border shadow-sm ${
          isDarkMode ? 'border-slate-700 bg-slate-900' : 'border-slate-200/70 bg-white'
        }`}
      >
        <div
          className={`flex flex-wrap items-center justify-between gap-3 border-b px-4 py-4 md:px-6 ${
            isDarkMode ? 'border-slate-700' : 'border-slate-200/80'
          }`}
        >
          <div>
            <h3 className={`font-maven-pro text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
              Gallery Items
            </h3>
          </div>
          <TooltipIconButton
            label="Add Gallery Item"
            variant="primary"
            tooltipPosition="bottom"
            onClick={openCreateDialog}
          >
            <ImagePlus size={17} />
          </TooltipIconButton>
        </div>
        <div className={`border-b px-4 py-3 md:px-6 ${isDarkMode ? 'border-slate-700' : 'border-slate-200/80'}`}>
          <div className="grid grid-cols-1 gap-2 lg:grid-cols-[minmax(0,1fr)_180px_180px_auto]">
            <label className="relative">
              <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={searchTerm}
                onChange={(event) => setFilterField('searchTerm', event.target.value)}
                placeholder="Search title, description, category..."
                className={`w-full rounded-xl border py-2 pl-9 pr-3 text-sm outline-none focus:border-emerald-500 ${
                  isDarkMode
                    ? 'border-slate-600 bg-slate-800 text-slate-100'
                    : 'border-slate-300 bg-white text-slate-700'
                }`}
              />
            </label>
            <label className="relative">
              <CalendarDays size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="date"
                value={startDate}
                onChange={(event) => setFilterField('startDate', event.target.value)}
                className={`w-full rounded-xl border py-2 pl-9 pr-3 text-sm outline-none focus:border-emerald-500 ${
                  isDarkMode
                    ? 'border-slate-600 bg-slate-800 text-slate-100'
                    : 'border-slate-300 bg-white text-slate-700'
                }`}
                title="Start Date"
                aria-label="Start Date"
              />
            </label>
            <label className="relative">
              <CalendarDays size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="date"
                value={endDate}
                onChange={(event) => setFilterField('endDate', event.target.value)}
                className={`w-full rounded-xl border py-2 pl-9 pr-3 text-sm outline-none focus:border-emerald-500 ${
                  isDarkMode
                    ? 'border-slate-600 bg-slate-800 text-slate-100'
                    : 'border-slate-300 bg-white text-slate-700'
                }`}
                title="End Date"
                aria-label="End Date"
              />
            </label>
            <div className="flex items-center justify-end">
              <TooltipIconButton label="Clear Filters" size="sm" onClick={resetFilters}>
                <XCircle size={15} />
              </TooltipIconButton>
            </div>
          </div>
        </div>

        <div className="overflow-x-hidden">
          <table className="w-full text-left text-sm">
            <thead className={isDarkMode ? 'bg-slate-800 text-slate-200' : 'bg-slate-100/80 text-slate-700'}>
              <tr>
                <th className="px-4 py-3 font-semibold">Preview</th>
                <th className="px-4 py-3 font-semibold">Title</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Media Type</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={5} className={`px-4 py-8 text-center ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Loading gallery items...
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={5} className={`px-4 py-8 text-center ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    No gallery items match the current filters.
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item.id} className={`border-t align-top ${isDarkMode ? 'border-slate-700' : 'border-slate-200/80'}`}>
                    <td className="px-4 py-3">
                      {item.mediaUrl && String(item.mediaType || '').toLowerCase() === 'image' ? (
                        <button
                          type="button"
                          onClick={() => openImagePreview(toAbsoluteUrl(item.mediaUrl), item.title || 'Gallery Image')}
                          className={`rounded-lg border p-0.5 transition hover:scale-[1.02] ${
                            isDarkMode ? 'border-slate-700' : 'border-slate-200'
                          }`}
                          title="View Image"
                          aria-label={`View image for ${item.title || 'gallery item'}`}
                        >
                          <img
                            src={toAbsoluteUrl(item.mediaUrl)}
                            alt={item.title}
                            className="h-14 w-20 rounded-lg object-cover"
                            loading="lazy"
                          />
                        </button>
                      ) : (
                        <div
                          className={`flex h-14 w-20 items-center justify-center rounded-lg border ${
                            isDarkMode ? 'border-slate-700 bg-slate-800 text-slate-400' : 'border-slate-200 bg-slate-50 text-slate-400'
                          }`}
                        >
                          <span className="text-xs font-medium uppercase">{item.mediaType || 'N/A'}</span>
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <p className={`font-semibold ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>{item.title}</p>
                      <p className={`max-w-sm text-xs ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                        {item.description || '-'}
                      </p>
                    </td>
                    <td className={`px-4 py-3 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>{item.category}</td>
                    <td className={`px-4 py-3 capitalize ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>
                      {item.mediaType}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <TooltipIconButton
                          label="Edit Gallery Item"
                          size="sm"
                          onClick={() => openEditDialog(item)}
                        >
                          <PencilLine size={14} />
                        </TooltipIconButton>
                        <TooltipIconButton
                          label="Delete Gallery Item"
                          variant="danger"
                          size="sm"
                          onClick={() => handleDelete(item)}
                        >
                          <Trash2 size={14} />
                        </TooltipIconButton>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <TablePagination
          totalItems={totalItems}
          currentPage={currentPage}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onPageSizeChange={setPageSize}
        />
      </section>

      <ModalDialog
        isOpen={isModalOpen}
        title={editingItem ? 'Update Gallery Item' : 'Add Gallery Item'}
        onClose={closeModal}
        onSubmit={handleSubmit}
        submitText={editingItem ? 'Update Item' : 'Create Item'}
        isSubmitting={isSubmitting}
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-slate-700">Title</span>
            <input
              className="rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-emerald-500"
              value={form.title}
              onChange={(event) => setField('title', event.target.value)}
              required
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-slate-700">Category</span>
            <select
              className="rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-emerald-500"
              value={form.category}
              onChange={(event) => setField('category', event.target.value)}
              required
            >
              {form.category && !categories.some((category) => category.name === form.category) ? (
                <option value={form.category}>{form.category}</option>
              ) : null}
              {categories.length === 0 ? (
                <option value="">No category found</option>
              ) : (
                categories.map((category) => (
                  <option key={category.id} value={category.name}>
                    {category.name}
                  </option>
                ))
              )}
            </select>
          </label>
          <label className="flex flex-col gap-2 md:col-span-2">
            <span className="text-sm font-semibold text-slate-700">Description</span>
            <textarea
              className="min-h-24 rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-emerald-500"
              value={form.description}
              onChange={(event) => setField('description', event.target.value)}
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-slate-700">Media Type</span>
            <select
              className="rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-emerald-500"
              value={form.mediaType}
              onChange={(event) => setField('mediaType', event.target.value)}
            >
              <option value="image">Image</option>
              <option value="video">Video</option>
            </select>
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-slate-700">
              {editingItem ? 'Replace File (optional)' : 'File'}
            </span>
            <input
              type="file"
              accept="image/*,video/*"
              className="rounded-xl border border-slate-300 px-3 py-2 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-100 file:px-3 file:py-1.5"
              onChange={(event) => setField('file', event.target.files?.[0] || null)}
            />
          </label>
        </div>
      </ModalDialog>

      <ImagePreviewDialog
        isOpen={isImagePreviewOpen}
        imageUrl={imagePreviewUrl}
        title={imagePreviewTitle}
        onClose={closeImagePreview}
      />
    </div>
  );
}
