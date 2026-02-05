type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

const buildPages = (current: number, total: number) => {
  const pages: number[] = [];
  const start = Math.max(0, current - 2);
  const end = Math.min(total - 1, current + 2);
  for (let i = start; i <= end; i += 1) {
    pages.push(i);
  }
  return pages;
};

export default function Pagination({
  page,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = buildPages(page, totalPages);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <button
        type="button"
        onClick={() => onPageChange(Math.max(0, page - 1))}
        disabled={page === 0}
        className="rounded-md border border-zinc-200 px-3 py-1 text-sm text-zinc-700 disabled:cursor-not-allowed"
      >
        Previous
      </button>
      <div className="flex items-center gap-2">
        {pages.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onPageChange(item)}
            className={`rounded-md px-3 py-1 text-sm ${
              item === page
                ? "bg-zinc-900 text-white"
                : "border border-zinc-200 text-zinc-700"
            }`}
          >
            {item + 1}
          </button>
        ))}
      </div>
      <p className="text-sm text-zinc-500">
        Page {page + 1} of {totalPages}
      </p>
    </div>
  );
}
