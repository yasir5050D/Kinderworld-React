import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useAdminUiStore } from '../../store/adminUiStore';

export default function ModalDialog({
  isOpen,
  title,
  onClose,
  onSubmit,
  submitText = 'Save',
  isSubmitting = false,
  children,
}) {
  const isDarkMode = useAdminUiStore((state) => state.isDarkMode);
  const [showValidation, setShowValidation] = useState(false);

  function getFieldLabel(field) {
    const ariaLabel = field.getAttribute?.('aria-label');
    if (ariaLabel) {
      return ariaLabel.trim();
    }

    const closestLabel = field.closest?.('label');
    const labelText = closestLabel?.querySelector?.('span')?.textContent?.trim();
    if (labelText) {
      return labelText;
    }

    const nameAttr = field.getAttribute?.('name');
    if (nameAttr) {
      return nameAttr;
    }

    return 'This field';
  }

  function updateRequiredValidityMessage(field) {
    if (!field || typeof field.setCustomValidity !== 'function' || !field.validity) {
      return;
    }

    if (field.validity.valueMissing) {
      field.setCustomValidity(`${getFieldLabel(field)} is required.`);
      return;
    }

    field.setCustomValidity('');
  }

  useEffect(() => {
    if (!isOpen) {
      setShowValidation(false);
      return undefined;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape' && !isSubmitting) {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, isSubmitting, onClose]);

  if (!isOpen) {
    return null;
  }

  function handleFormSubmit(event) {
    const formElement = event.currentTarget;
    if (!formElement.checkValidity()) {
      event.preventDefault();
      event.stopPropagation();
      setShowValidation(true);
      const invalidFields = formElement.querySelectorAll(':invalid');
      invalidFields.forEach((field) => updateRequiredValidityMessage(field));
      formElement.reportValidity();
      return;
    }

    onSubmit(event);
  }

  function handleInvalidCapture(event) {
    updateRequiredValidityMessage(event.target);
  }

  function handleFieldInput(event) {
    const field = event.target;
    if (typeof field.setCustomValidity === 'function') {
      field.setCustomValidity('');
    }
  }

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-[1px]">
      <div
        className={`max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-[24px] border shadow-[0_20px_50px_-16px_rgba(15,23,42,0.35)] ${
          isDarkMode ? 'border-slate-700 bg-slate-900' : 'border-slate-200/80 bg-white'
        }`}
      >
        <div className={`flex items-center justify-between border-b px-5 py-4 ${isDarkMode ? 'border-slate-700' : 'border-slate-200/80'}`}>
          <h3 className={`font-maven-pro text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>{title}</h3>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            title="Close Dialog"
            aria-label="Close Dialog"
            className={`rounded-full p-1.5 disabled:cursor-not-allowed ${
              isDarkMode
                ? 'text-slate-300 hover:bg-slate-800 hover:text-white'
                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
            }`}
          >
            <X size={20} />
          </button>
        </div>

        <form
          onSubmit={handleFormSubmit}
          noValidate
          onInvalidCapture={handleInvalidCapture}
          onInputCapture={handleFieldInput}
          onChangeCapture={handleFieldInput}
          className={`validation-form ${showValidation ? 'show-validation' : ''}`}
        >
          <div
            className={`max-h-[calc(90vh-140px)] overflow-y-auto p-5 ${
              isDarkMode
                ? '[&_span]:text-slate-200 [&_input]:border-slate-600 [&_input]:bg-slate-800 [&_input]:text-slate-100 [&_input]:placeholder:text-slate-400 [&_select]:border-slate-600 [&_select]:bg-slate-800 [&_select]:text-slate-100 [&_textarea]:border-slate-600 [&_textarea]:bg-slate-800 [&_textarea]:text-slate-100 [&_textarea]:placeholder:text-slate-400'
                : ''
            }`}
          >
            {children}
          </div>
          <div
            className={`flex items-center justify-end gap-3 border-t px-5 py-4 ${
              isDarkMode ? 'border-slate-700 bg-slate-950/70' : 'border-slate-200/80 bg-slate-50/90'
            }`}
          >
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              title="Cancel"
              aria-label="Cancel"
              className={`rounded-full border px-4 py-2 font-semibold disabled:cursor-not-allowed disabled:opacity-70 ${
                isDarkMode
                  ? 'border-slate-600 text-slate-200 hover:bg-slate-800'
                  : 'border-slate-300 text-slate-700 hover:bg-slate-100'
              }`}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              title={isSubmitting ? 'Saving' : submitText}
              aria-label={isSubmitting ? 'Saving' : submitText}
              className="rounded-full bg-emerald-500 px-5 py-2 font-semibold text-white hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? 'Saving...' : submitText}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
