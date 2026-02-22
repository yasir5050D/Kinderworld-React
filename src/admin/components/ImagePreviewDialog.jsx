import { useEffect } from 'react';
import { X } from 'lucide-react';
import { useAdminUiStore } from '../../store/adminUiStore';

export default function ImagePreviewDialog({
  isOpen,
  imageUrl,
  title = 'Image Preview',
  onClose,
}) {
  const isDarkMode = useAdminUiStore((state) => state.isDarkMode);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !imageUrl) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center bg-slate-950/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-4xl overflow-hidden rounded-2xl border shadow-2xl ${
          isDarkMode ? 'border-slate-700 bg-slate-900' : 'border-slate-200 bg-white'
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        <div
          className={`flex items-center justify-between border-b px-4 py-3 ${
            isDarkMode ? 'border-slate-700' : 'border-slate-200'
          }`}
        >
          <h3 className={`font-semibold ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>{title}</h3>
          <button
            type="button"
            onClick={onClose}
            title="Close Preview"
            aria-label="Close Preview"
            className={`rounded-full p-1.5 ${
              isDarkMode
                ? 'text-slate-300 hover:bg-slate-800 hover:text-white'
                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
            }`}
          >
            <X size={18} />
          </button>
        </div>
        <div className="max-h-[80vh] overflow-auto p-4">
          <img src={imageUrl} alt={title} className="mx-auto h-auto max-h-[72vh] w-full rounded-xl object-contain" />
        </div>
      </div>
    </div>
  );
}
