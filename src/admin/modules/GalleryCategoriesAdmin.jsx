import { useEffect } from 'react';
import { PencilLine, PlusCircle, Tags, Trash2 } from 'lucide-react';
import ModalDialog from '../components/ModalDialog';
import TooltipIconButton from '../components/TooltipIconButton';
import { confirmDelete, showError, showInfo, showSuccess } from '../utils/alerts';
import { useGalleryAdminStore } from '../../store/galleryAdminStore';
import { useAdminUiStore } from '../../store/adminUiStore';

export default function GalleryCategoriesAdmin() {
  const isDarkMode = useAdminUiStore((state) => state.isDarkMode);
  const categories = useGalleryAdminStore((state) => state.categories);
  const isCategorySubmitting = useGalleryAdminStore((state) => state.isCategorySubmitting);
  const isCategoryModalOpen = useGalleryAdminStore((state) => state.isCategoryModalOpen);
  const editingCategory = useGalleryAdminStore((state) => state.editingCategory);
  const categoryFormName = useGalleryAdminStore((state) => state.categoryFormName);
  const setCategoryFormName = useGalleryAdminStore((state) => state.setCategoryFormName);
  const openCreateCategoryDialog = useGalleryAdminStore((state) => state.openCreateCategoryDialog);
  const openEditCategoryDialog = useGalleryAdminStore((state) => state.openEditCategoryDialog);
  const closeCategoryModal = useGalleryAdminStore((state) => state.closeCategoryModal);
  const loadCategories = useGalleryAdminStore((state) => state.loadCategories);
  const saveCategory = useGalleryAdminStore((state) => state.saveCategory);
  const deleteCategoryById = useGalleryAdminStore((state) => state.deleteCategoryById);

  useEffect(() => {
    async function initialCategoryLoad() {
      const result = await loadCategories();
      if (!result.ok) {
        await showError(result.error, 'Failed To Load Categories');
      }
    }

    initialCategoryLoad();
  }, [loadCategories]);

  async function handleCategorySubmit(event) {
    event.preventDefault();

    if (!categoryFormName.trim()) {
      await showInfo('Please enter category name.', 'Category Required');
      return;
    }

    const result = await saveCategory();
    if (!result.ok) {
      await showError(result.error, 'Unable To Save Category');
      return;
    }

    await showSuccess(
      result.mode === 'update' ? 'Category updated successfully.' : 'Category created successfully.',
    );
  }

  async function handleDeleteCategory(category) {
    const confirmed = await confirmDelete(`"${category.name}"`);
    if (!confirmed) {
      return;
    }

    const result = await deleteCategoryById(category.id);
    if (!result.ok) {
      await showError(result.error, 'Delete Failed');
      return;
    }

    await showSuccess('Category deleted successfully.');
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
              Gallery Categories
            </h3>
          </div>
          <TooltipIconButton label="Add Category" variant="primary" tooltipPosition="bottom" onClick={openCreateCategoryDialog}>
            <PlusCircle size={17} />
          </TooltipIconButton>
        </div>
        <div className="overflow-x-hidden">
          <table className="w-full text-left text-sm">
            <thead className={isDarkMode ? 'bg-slate-800 text-slate-200' : 'bg-slate-100/80 text-slate-700'}>
              <tr>
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.length === 0 ? (
                <tr>
                  <td colSpan={2} className={`px-4 py-8 text-center ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    No categories found.
                  </td>
                </tr>
              ) : (
                categories.map((category) => (
                  <tr key={category.id} className={`border-t align-top ${isDarkMode ? 'border-slate-700' : 'border-slate-200/80'}`}>
                    <td className={`px-4 py-3 font-semibold ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>
                      {category.name}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <TooltipIconButton
                          label="Edit Category"
                          size="sm"
                          onClick={() => openEditCategoryDialog(category)}
                        >
                          <PencilLine size={14} />
                        </TooltipIconButton>
                        <TooltipIconButton
                          label="Delete Category"
                          variant="danger"
                          size="sm"
                          onClick={() => handleDeleteCategory(category)}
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
      </section>

      <ModalDialog
        isOpen={isCategoryModalOpen}
        title={editingCategory ? 'Update Category' : 'Add Category'}
        onClose={closeCategoryModal}
        onSubmit={handleCategorySubmit}
        submitText={editingCategory ? 'Update Category' : 'Create Category'}
        isSubmitting={isCategorySubmitting}
      >
        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-slate-700">Category Name</span>
          <div className="relative">
            <Tags size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              className="w-full rounded-xl border border-slate-300 py-2 pl-9 pr-3 outline-none focus:border-emerald-500"
              value={categoryFormName}
              onChange={(event) => setCategoryFormName(event.target.value)}
              required
            />
          </div>
        </label>
      </ModalDialog>
    </div>
  );
}
