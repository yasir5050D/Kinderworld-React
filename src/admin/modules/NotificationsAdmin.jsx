import { useEffect } from 'react';
import { BellPlus, CalendarDays, Image as ImageIcon, PencilLine, Search, Trash2, XCircle } from 'lucide-react';
import { toAbsoluteUrl } from '../api/adminApi';
import ImagePreviewDialog from '../components/ImagePreviewDialog';
import ModalDialog from '../components/ModalDialog';
import TablePagination from '../components/TablePagination';
import TooltipIconButton from '../components/TooltipIconButton';
import { confirmAction, confirmDelete, showError, showInfo, showSuccess } from '../utils/alerts';
import {
  useNotificationsAdminStore,
} from '../../store/notificationsAdminStore';
import { useAdminUiStore } from '../../store/adminUiStore';

export default function NotificationsAdmin() {
  const isDarkMode = useAdminUiStore((state) => state.isDarkMode);
  const isImagePreviewOpen = useAdminUiStore((state) => state.isImagePreviewOpen);
  const imagePreviewUrl = useAdminUiStore((state) => state.imagePreviewUrl);
  const imagePreviewTitle = useAdminUiStore((state) => state.imagePreviewTitle);
  const openImagePreview = useAdminUiStore((state) => state.openImagePreview);
  const closeImagePreview = useAdminUiStore((state) => state.closeImagePreview);
  const items = useNotificationsAdminStore((state) => state.items);
  const totalItems = useNotificationsAdminStore((state) => state.totalItems);
  const types = useNotificationsAdminStore((state) => state.types);
  const isLoading = useNotificationsAdminStore((state) => state.isLoading);
  const isSubmitting = useNotificationsAdminStore((state) => state.isSubmitting);
  const currentPage = useNotificationsAdminStore((state) => state.currentPage);
  const pageSize = useNotificationsAdminStore((state) => state.pageSize);
  const searchTerm = useNotificationsAdminStore((state) => state.searchTerm);
  const startDate = useNotificationsAdminStore((state) => state.startDate);
  const endDate = useNotificationsAdminStore((state) => state.endDate);
  const isModalOpen = useNotificationsAdminStore((state) => state.isModalOpen);
  const editingItem = useNotificationsAdminStore((state) => state.editingItem);
  const form = useNotificationsAdminStore((state) => state.form);
  const setCurrentPage = useNotificationsAdminStore((state) => state.setCurrentPage);
  const setPageSize = useNotificationsAdminStore((state) => state.setPageSize);
  const setFilterField = useNotificationsAdminStore((state) => state.setFilterField);
  const resetFilters = useNotificationsAdminStore((state) => state.resetFilters);
  const setField = useNotificationsAdminStore((state) => state.setField);
  const openCreateDialog = useNotificationsAdminStore((state) => state.openCreateDialog);
  const openEditDialog = useNotificationsAdminStore((state) => state.openEditDialog);
  const closeModal = useNotificationsAdminStore((state) => state.closeModal);
  const loadItems = useNotificationsAdminStore((state) => state.loadItems);
  const loadTypes = useNotificationsAdminStore((state) => state.loadTypes);
  const saveItem = useNotificationsAdminStore((state) => state.saveItem);
  const deleteItemById = useNotificationsAdminStore((state) => state.deleteItemById);

  useEffect(() => {
    async function initialLoad() {
      const result = await loadItems();
      if (!result.ok) {
        await showError(result.error, 'Failed To Load Notifications');
      }
    }

    initialLoad();
  }, [currentPage, endDate, loadItems, pageSize, searchTerm, startDate]);

  useEffect(() => {
    async function initialTypeLoad() {
      const result = await loadTypes();
      if (!result.ok) {
        await showError(result.error, 'Failed To Load Types');
      }
    }

    initialTypeLoad();
  }, [loadTypes]);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.title.trim()) {
      await showInfo('Please enter a title before submitting.', 'Title Required');
      return;
    }

    if (!form.content.trim()) {
      await showInfo('Please enter a message before submitting.', 'Message Required');
      return;
    }

    if (!form.type.trim()) {
      await showInfo('Please select notification type before submitting.', 'Type Required');
      return;
    }

    if (!form.publishedOn) {
      await showInfo('Please select a publish date before submitting.', 'Publish Date Required');
      return;
    }

    if (editingItem && (editingItem.id === null || editingItem.id === undefined)) {
      await showError('Invalid announcement record selected. Please refresh and try again.', 'Update Failed');
      return;
    }

    if (!editingItem) {
      const confirmed = await confirmAction({
        title: 'Create announcement?',
        text: 'A new announcement will be published.',
        confirmText: 'Create',
        icon: 'question',
      });

      if (!confirmed) {
        return;
      }
    }

    const result = await saveItem();
    if (!result.ok) {
      await showError(result.error, 'Unable To Save Announcement');
      return;
    }

    await showSuccess(
      result.mode === 'update' ? 'Announcement updated successfully.' : 'Announcement created successfully.',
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

    await showSuccess('Announcement deleted successfully.');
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
              Notification Items
            </h3>
          </div>
          <TooltipIconButton
            label="Add Announcement"
            variant="primary"
            tooltipPosition="bottom"
            onClick={openCreateDialog}
          >
            <BellPlus size={17} />
          </TooltipIconButton>
        </div>
        <div className={`border-b px-4 py-3 md:px-6 ${isDarkMode ? 'border-slate-700' : 'border-slate-200/80'}`}>
          <div className="grid grid-cols-1 gap-2 lg:grid-cols-[minmax(0,1fr)_180px_180px_auto]">
            <label className="relative">
              <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={searchTerm}
                onChange={(event) => setFilterField('searchTerm', event.target.value)}
                placeholder="Search title, type or message..."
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
                <th className="px-4 py-3 font-semibold">Type</th>
                <th className="px-4 py-3 font-semibold">Message</th>
                <th className="px-4 py-3 font-semibold">Published On</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={7} className={`px-4 py-8 text-center ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Loading notifications...
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={7} className={`px-4 py-8 text-center ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    No notifications match the current filters.
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item.id} className={`border-t align-top ${isDarkMode ? 'border-slate-700' : 'border-slate-200/80'}`}>
                    <td className="px-4 py-3">
                      {item.imageUrl ? (
                        <button
                          type="button"
                          onClick={() => openImagePreview(toAbsoluteUrl(item.imageUrl), item.title || 'Notification Image')}
                          className={`rounded-lg border p-0.5 transition hover:scale-[1.02] ${
                            isDarkMode ? 'border-slate-700' : 'border-slate-200'
                          }`}
                          title="View Image"
                          aria-label={`View image for ${item.title || 'notification'}`}
                        >
                          <img
                            src={toAbsoluteUrl(item.imageUrl)}
                            alt={item.title || 'Notification image'}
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
                          <ImageIcon size={16} />
                        </div>
                      )}
                    </td>
                    <td className={`px-4 py-3 font-semibold ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>
                      {item.title}
                    </td>
                    <td className={`px-4 py-3 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>{item.type}</td>
                    <td className={`px-4 py-3 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>{item.content}</td>
                    <td className={`px-4 py-3 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>{item.publishedOn}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          item.isActive
                            ? isDarkMode
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : 'bg-emerald-100 text-emerald-700'
                            : isDarkMode
                              ? 'bg-slate-700 text-slate-200'
                              : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {item.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <TooltipIconButton
                          label="Edit Announcement"
                          size="sm"
                          onClick={() => openEditDialog(item)}
                        >
                          <PencilLine size={14} />
                        </TooltipIconButton>
                        <TooltipIconButton
                          label="Delete Announcement"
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
        title={editingItem ? 'Update Announcement' : 'Add Announcement'}
        onClose={closeModal}
        onSubmit={handleSubmit}
        submitText={editingItem ? 'Update Announcement' : 'Create Announcement'}
        isSubmitting={isSubmitting}
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <label className="flex flex-col gap-2 md:col-span-2">
            <span className="text-sm font-semibold text-slate-700">Title</span>
            <input
              className="rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-emerald-500"
              value={form.title}
              onChange={(event) => setField('title', event.target.value)}
              required
            />
          </label>
          <label className="flex flex-col gap-2 md:col-span-2">
            <span className="text-sm font-semibold text-slate-700">Type</span>
            <select
              className="rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-emerald-500"
              value={form.type}
              onChange={(event) => setField('type', event.target.value)}
              required
            >
              {form.type && !types.some((type) => type.name === form.type) ? (
                <option value={form.type}>{form.type}</option>
              ) : null}
              {types.length === 0 ? (
                <option value="">No type found</option>
              ) : (
                types.map((type) => (
                  <option key={type.id} value={type.name}>
                    {type.name}
                  </option>
                ))
              )}
            </select>
          </label>
          <label className="flex flex-col gap-2 md:col-span-2">
            <span className="text-sm font-semibold text-slate-700">Message</span>
            <textarea
              className="min-h-24 rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-emerald-500"
              value={form.content}
              onChange={(event) => setField('content', event.target.value)}
              required
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-slate-700">Publish Date</span>
            <input
              type="date"
              className="rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-emerald-500"
              value={form.publishedOn}
              onChange={(event) => setField('publishedOn', event.target.value)}
              required
            />
          </label>
          <label className="flex items-center gap-3 pt-7">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(event) => setField('isActive', event.target.checked)}
              className="h-4 w-4 rounded border-slate-300"
            />
            <span className="text-sm font-semibold text-slate-700">Active</span>
          </label>
          <label className="flex flex-col gap-2 md:col-span-2">
            <span className="text-sm font-semibold text-slate-700">
              {editingItem ? 'Replace Image (optional)' : 'Image (optional)'}
            </span>
            <input
              type="file"
              accept="image/*"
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
