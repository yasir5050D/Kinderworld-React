import Swal from 'sweetalert2';
import { useAdminUiStore } from '../../store/adminUiStore';

function getBaseConfig() {
  const isDarkMode = useAdminUiStore.getState().isDarkMode;
  return {
    confirmButtonColor: '#0284c7',
    cancelButtonColor: '#64748b',
    background: isDarkMode ? '#0f172a' : '#ffffff',
    color: isDarkMode ? '#e2e8f0' : '#0f172a',
  };
}

export async function showSuccess(message, title = 'Success') {
  await Swal.fire({
    ...getBaseConfig(),
    icon: 'success',
    title,
    text: message,
  });
}

export async function showError(message, title = 'Error') {
  await Swal.fire({
    ...getBaseConfig(),
    icon: 'error',
    title,
    text: message,
  });
}

export async function showInfo(message, title = 'Info') {
  await Swal.fire({
    ...getBaseConfig(),
    icon: 'info',
    title,
    text: message,
  });
}

export async function confirmDelete(itemLabel = 'this item') {
  const result = await Swal.fire({
    ...getBaseConfig(),
    icon: 'warning',
    title: 'Delete Confirmation',
    text: `Are you sure you want to delete ${itemLabel}?`,
    showCancelButton: true,
    confirmButtonText: 'Yes, delete',
    cancelButtonText: 'Cancel',
  });

  return result.isConfirmed;
}

export async function confirmAction({
  title = 'Are you sure?',
  text = 'Please confirm this action.',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  icon = 'question',
} = {}) {
  const result = await Swal.fire({
    ...getBaseConfig(),
    icon,
    title,
    text,
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
  });

  return result.isConfirmed;
}
