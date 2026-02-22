import { useEffect } from 'react';
import { CalendarDays, Image as ImageIcon, PencilLine, PlusCircle, Search, Trash2, XCircle } from 'lucide-react';
import { toAbsoluteUrl } from '../api/adminApi';
import ImagePreviewDialog from '../components/ImagePreviewDialog';
import ModalDialog from '../components/ModalDialog';
import TablePagination from '../components/TablePagination';
import TooltipIconButton from '../components/TooltipIconButton';
import { confirmAction, confirmDelete, showError, showInfo, showSuccess } from '../utils/alerts';
import { useTeacherAdminStore } from '../../store/teachersAdminStore';
import { useAdminUiStore } from '../../store/adminUiStore';

export default function TeachersAdmin() {
    const isDarkMode = useAdminUiStore((state) => state.isDarkMode);
    const isImagePreviewOpen = useAdminUiStore((state) => state.isImagePreviewOpen);
    const imagePreviewUrl = useAdminUiStore((state) => state.imagePreviewUrl);
    const imagePreviewTitle = useAdminUiStore((state) => state.imagePreviewTitle);
    const openImagePreview = useAdminUiStore((state) => state.openImagePreview);
    const closeImagePreview = useAdminUiStore((state) => state.closeImagePreview);
    const items = useTeacherAdminStore((state) => state.items);
    const totalItems = useTeacherAdminStore((state) => state.totalItems);
    const isLoading = useTeacherAdminStore((state) => state.isLoading);
    const isSubmitting = useTeacherAdminStore((state) => state.isSubmitting);
    const currentPage = useTeacherAdminStore((state) => state.currentPage);
    const pageSize = useTeacherAdminStore((state) => state.pageSize);
    const searchTerm = useTeacherAdminStore((state) => state.searchTerm);
    const startDate = useTeacherAdminStore((state) => state.startDate);
    const endDate = useTeacherAdminStore((state) => state.endDate);
    const isModalOpen = useTeacherAdminStore((state) => state.isModalOpen);
    const editingItem = useTeacherAdminStore((state) => state.editingItem);
    const form = useTeacherAdminStore((state) => state.form);
    const setCurrentPage = useTeacherAdminStore((state) => state.setCurrentPage);
    const setPageSize = useTeacherAdminStore((state) => state.setPageSize);
    const setFilterField = useTeacherAdminStore((state) => state.setFilterField);
    const resetFilters = useTeacherAdminStore((state) => state.resetFilters);
    const setField = useTeacherAdminStore((state) => state.setField);
    const openCreateDialog = useTeacherAdminStore((state) => state.openCreateDialog);
    const openEditDialog = useTeacherAdminStore((state) => state.openEditDialog);
    const closeModal = useTeacherAdminStore((state) => state.closeModal);
    const loadItems = useTeacherAdminStore((state) => state.loadItems);
    const saveItem = useTeacherAdminStore((state) => state.saveItem);
    const deleteItemById = useTeacherAdminStore((state) => state.deleteItemById);

    useEffect(() => {
        async function initialLoad() {
            const result = await loadItems();
            if (!result.ok) {
                await showError(result.error, 'Failed To Load Teachers');
            }
        }

        initialLoad();
    }, [currentPage, endDate, loadItems, pageSize, searchTerm, startDate]);

    async function handleSubmit(event) {
        event.preventDefault();

        if (!form.fullName.trim()) {
            await showInfo('Please enter full name before submitting.', 'Full Name Required');
            return;
        }

        if (!form.designation.trim()) {
            await showInfo('Please enter designation before submitting.', 'Designation Required');
            return;
        }

        if (editingItem && (editingItem.id === null || editingItem.id === undefined)) {
            await showError('Invalid teacher record selected. Please refresh and try again.', 'Update Failed');
            return;
        }

        if (!editingItem && !form.photo) {
            await showInfo('Please select a teacher photo before submitting.', 'Photo Required');
            return;
        }

        if (!editingItem) {
            const confirmed = await confirmAction({
                title: 'Create teacher profile?',
                text: 'A new teacher profile will be created.',
                confirmText: 'Create',
                icon: 'question',
            });

            if (!confirmed) {
                return;
            }
        }

        const result = await saveItem();
        if (!result.ok) {
            await showError(result.error, 'Unable To Save Teacher Member');
            return;
        }

        await showSuccess(
            result.mode === 'update' ? 'Teacher updated successfully.' : 'Teacher profile created successfully.',
        );
    }

    async function handleDelete(item) {
        const confirmed = await confirmDelete(`"${item.fullName}"`);
        if (!confirmed) {
            return;
        }

        const result = await deleteItemById(item.id);
        if (!result.ok) {
            await showError(result.error, 'Delete Failed');
            return;
        }

        await showSuccess('Teacher profile deleted successfully.');
    }

    return (
        <div className="space-y-5">
            <section
                className={`overflow-hidden rounded-[24px] border shadow-sm ${isDarkMode ? 'border-slate-700 bg-slate-900' : 'border-slate-200/70 bg-white'
                    }`}
            >
                <div
                    className={`flex flex-wrap items-center justify-between gap-3 border-b px-4 py-4 md:px-6 ${isDarkMode ? 'border-slate-700' : 'border-slate-200/80'
                        }`}
                >
                    <div>
                        <h3 className={`font-maven-pro text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
                            Teacher Management
                        </h3>
                    </div>
                    <TooltipIconButton
                        label="Add Teacher"
                        variant="primary"
                        tooltipPosition="bottom"
                        onClick={openCreateDialog}
                    >
                        <PlusCircle size={17} />
                    </TooltipIconButton>
                </div>
                <div className={`border-b px-4 py-3 md:px-6 ${isDarkMode ? 'border-slate-700' : 'border-slate-200/80'}`}>
                    <div className="grid grid-cols-1 gap-2 lg:grid-cols-[minmax(0,1fr)_180px_180px_auto]">
                        <label className="relative">
                            <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input
                                value={searchTerm}
                                onChange={(event) => setFilterField('searchTerm', event.target.value)}
                                placeholder="Search name, designation, bio..."
                                className={`w-full rounded-xl border py-2 pl-9 pr-3 text-sm outline-none focus:border-emerald-500 ${isDarkMode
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
                                className={`w-full rounded-xl border py-2 pl-9 pr-3 text-sm outline-none focus:border-emerald-500 ${isDarkMode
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
                                className={`w-full rounded-xl border py-2 pl-9 pr-3 text-sm outline-none focus:border-emerald-500 ${isDarkMode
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
                                <th className="px-4 py-3 font-semibold">Photo</th>
                                <th className="px-4 py-3 font-semibold">Name</th>
                                <th className="px-4 py-3 font-semibold">Designation</th>
                                <th className="px-4 py-3 font-semibold">Bio</th>
                                <th className="px-4 py-3 font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading ? (
                                <tr>
                                    <td colSpan={5} className={`px-4 py-8 text-center ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                                        Loading teachers...
                                    </td>
                                </tr>
                            ) : items.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className={`px-4 py-8 text-center ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                                        No teachers match the current filters.
                                    </td>
                                </tr>
                            ) : (
                                items.map((item) => (
                                    <tr key={item.id} className={`border-t align-top ${isDarkMode ? 'border-slate-700' : 'border-slate-200/80'}`}>
                                        <td className="px-4 py-3">
                                            {item.photoUrl ? (
                                                <button
                                                    type="button"
                                                    onClick={() => openImagePreview(toAbsoluteUrl(item.photoUrl), item.fullName || 'Teacher Photo')}
                                                    className={`rounded-full p-0.5 transition hover:scale-[1.02] ${isDarkMode ? 'ring-2 ring-slate-700' : 'ring-2 ring-slate-200'
                                                        }`}
                                                    title="View Photo"
                                                    aria-label={`View photo for ${item.fullName || 'teacher'}`}
                                                >
                                                    <img
                                                        src={toAbsoluteUrl(item.photoUrl)}
                                                        alt={item.fullName}
                                                        className="h-14 w-14 rounded-full object-cover"
                                                        loading="lazy"
                                                    />
                                                </button>
                                            ) : (
                                                <div
                                                    className={`flex h-14 w-14 items-center justify-center rounded-full border ${isDarkMode ? 'border-slate-700 bg-slate-800 text-slate-400' : 'border-slate-200 bg-slate-50 text-slate-400'
                                                        }`}
                                                >
                                                    <ImageIcon size={16} />
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-4 py-3">
                                            <p className={`font-semibold ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>{item.fullName}</p>
                                        </td>
                                        <td className={`px-4 py-3 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>{item.designation}</td>
                                        <td className={`px-4 py-3 ${isDarkMode ? 'text-slate-200' : 'text-slate-700'}`}>{item.bio || '-'}</td>
                                        <td className="px-4 py-3">
                                            <div className="flex flex-wrap gap-2">
                                                <TooltipIconButton
                                                    label="Edit Teacher"
                                                    size="sm"
                                                    onClick={() => openEditDialog(item)}
                                                >
                                                    <PencilLine size={14} />
                                                </TooltipIconButton>
                                                <TooltipIconButton
                                                    label="Delete Teacher"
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
                title={editingItem ? 'Update Teacher' : 'Add Teacher'}
                onClose={closeModal}
                onSubmit={handleSubmit}
                submitText={editingItem ? 'Update Teacher' : 'Create Teacher'}
                isSubmitting={isSubmitting}
            >
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <label className="flex flex-col gap-2">
                        <span className="text-sm font-semibold text-slate-700">Full Name</span>
                        <input
                            className="rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-emerald-500"
                            value={form.fullName}
                            onChange={(event) => setField('fullName', event.target.value)}
                            required
                        />
                    </label>
                    <label className="flex flex-col gap-2">
                        <span className="text-sm font-semibold text-slate-700">Designation</span>
                        <input
                            className="rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-emerald-500"
                            value={form.designation}
                            onChange={(event) => setField('designation', event.target.value)}
                            required
                        />
                    </label>
                    <label className="flex flex-col gap-2 md:col-span-2">
                        <span className="text-sm font-semibold text-slate-700">Bio</span>
                        <textarea
                            className="min-h-24 rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-emerald-500"
                            value={form.bio}
                            onChange={(event) => setField('bio', event.target.value)}
                        />
                    </label>
                    <label className="flex flex-col gap-2 md:col-span-2">
                        <span className="text-sm font-semibold text-slate-700">
                            {editingItem ? 'Replace Photo (optional)' : 'Photo'}
                        </span>
                        <input
                            type="file"
                            accept="image/*"
                            className="rounded-xl border border-slate-300 px-3 py-2 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-100 file:px-3 file:py-1.5"
                            onChange={(event) => setField('photo', event.target.files?.[0] || null)}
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
