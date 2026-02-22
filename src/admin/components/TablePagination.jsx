import { ChevronLeft, ChevronRight } from 'lucide-react';
import TooltipIconButton from './TooltipIconButton';
import { useAdminUiStore } from '../../store/adminUiStore';

export default function TablePagination({
  totalItems,
  currentPage,
  pageSize,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [5, 10, 20, 50],
}) {
  const isDarkMode = useAdminUiStore((state) => state.isDarkMode);
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  const start = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalItems);

  return (
    <div
      className={`flex flex-col gap-3 border-t px-4 py-3 text-sm md:flex-row md:items-center md:justify-between ${
        isDarkMode ? 'border-slate-700 text-slate-300' : 'border-slate-200/80 text-slate-600'
      }`}
    >
      <div className="flex flex-wrap items-center gap-3">
        <p>
          Showing {start} to {end} of {totalItems}
        </p>
        <p
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            isDarkMode ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-700'
          }`}
        >
          Total Pages: {totalPages}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <label
          className={`inline-flex items-center gap-2 text-xs font-semibold ${
            isDarkMode ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          Per Page
          <select
            value={pageSize}
            onChange={(event) => onPageSizeChange(Number(event.target.value))}
            className={`rounded-full border px-2 py-1 text-xs font-semibold outline-none focus:border-emerald-500 ${
              isDarkMode
                ? 'border-slate-600 bg-slate-800 text-slate-100'
                : 'border-slate-300 bg-white text-slate-700'
            }`}
            title="Rows per page"
            aria-label="Rows per page"
          >
            {pageSizeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <TooltipIconButton
          label="Previous Page"
          size="sm"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          <ChevronLeft size={15} />
        </TooltipIconButton>
        <span
          className={`rounded-full px-3 py-1.5 font-semibold ${
            isDarkMode ? 'bg-slate-800 text-slate-100' : 'bg-slate-100 text-slate-700'
          }`}
        >
          {currentPage} / {totalPages}
        </span>
        <TooltipIconButton
          label="Next Page"
          size="sm"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          <ChevronRight size={15} />
        </TooltipIconButton>
      </div>
    </div>
  );
}
