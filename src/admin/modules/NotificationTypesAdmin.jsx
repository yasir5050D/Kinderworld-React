import { useEffect } from 'react';
import { PencilLine, PlusCircle, Tags, Trash2 } from 'lucide-react';
import ModalDialog from '../components/ModalDialog';
import TooltipIconButton from '../components/TooltipIconButton';
import { confirmDelete, showError, showInfo, showSuccess } from '../utils/alerts';
import { useNotificationsAdminStore } from '../../store/notificationsAdminStore';
import { useAdminUiStore } from '../../store/adminUiStore';

export default function NotificationTypesAdmin() {
  const isDarkMode = useAdminUiStore((state) => state.isDarkMode);
  const types = useNotificationsAdminStore((state) => state.types);
  const isTypeSubmitting = useNotificationsAdminStore((state) => state.isTypeSubmitting);
  const isTypeModalOpen = useNotificationsAdminStore((state) => state.isTypeModalOpen);
  const editingType = useNotificationsAdminStore((state) => state.editingType);
  const typeFormName = useNotificationsAdminStore((state) => state.typeFormName);
  const setTypeFormName = useNotificationsAdminStore((state) => state.setTypeFormName);
  const openCreateTypeDialog = useNotificationsAdminStore((state) => state.openCreateTypeDialog);
  const openEditTypeDialog = useNotificationsAdminStore((state) => state.openEditTypeDialog);
  const closeTypeModal = useNotificationsAdminStore((state) => state.closeTypeModal);
  const loadTypes = useNotificationsAdminStore((state) => state.loadTypes);
  const saveType = useNotificationsAdminStore((state) => state.saveType);
  const deleteTypeById = useNotificationsAdminStore((state) => state.deleteTypeById);

  useEffect(() => {
    async function initialTypeLoad() {
      const result = await loadTypes();
      if (!result.ok) {
        await showError(result.error, 'Failed To Load Types');
      }
    }

    initialTypeLoad();
  }, [loadTypes]);

  async function handleTypeSubmit(event) {
    event.preventDefault();

    if (!typeFormName.trim()) {
      await showInfo('Please enter type name.', 'Type Required');
      return;
    }

    const result = await saveType();
    if (!result.ok) {
      await showError(result.error, 'Unable To Save Type');
      return;
    }

    await showSuccess(result.mode === 'update' ? 'Type updated successfully.' : 'Type created successfully.');
  }

  async function handleDeleteType(type) {
    const confirmed = await confirmDelete(`"${type.name}"`);
    if (!confirmed) {
      return;
    }

    const result = await deleteTypeById(type.id);
    if (!result.ok) {
      await showError(result.error, 'Delete Failed');
      return;
    }

    await showSuccess('Type deleted successfully.');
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
              Notification Types
            </h3>
          </div>
          <TooltipIconButton label="Add Type" variant="primary" tooltipPosition="bottom" onClick={openCreateTypeDialog}>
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
              {types.length === 0 ? (
                <tr>
                  <td colSpan={2} className={`px-4 py-8 text-center ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    No types found.
                  </td>
                </tr>
              ) : (
                types.map((type) => (
                  <tr key={type.id} className={`border-t align-top ${isDarkMode ? 'border-slate-700' : 'border-slate-200/80'}`}>
                    <td className={`px-4 py-3 font-semibold ${isDarkMode ? 'text-slate-100' : 'text-slate-900'}`}>
                      {type.name}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <TooltipIconButton label="Edit Type" size="sm" onClick={() => openEditTypeDialog(type)}>
                          <PencilLine size={14} />
                        </TooltipIconButton>
                        <TooltipIconButton
                          label="Delete Type"
                          variant="danger"
                          size="sm"
                          onClick={() => handleDeleteType(type)}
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
        isOpen={isTypeModalOpen}
        title={editingType ? 'Update Type' : 'Add Type'}
        onClose={closeTypeModal}
        onSubmit={handleTypeSubmit}
        submitText={editingType ? 'Update Type' : 'Create Type'}
        isSubmitting={isTypeSubmitting}
      >
        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-slate-700">Type Name</span>
          <div className="relative">
            <Tags size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              className="w-full rounded-xl border border-slate-300 py-2 pl-9 pr-3 outline-none focus:border-emerald-500"
              value={typeFormName}
              onChange={(event) => setTypeFormName(event.target.value)}
              required
            />
          </div>
        </label>
      </ModalDialog>
    </div>
  );
}
