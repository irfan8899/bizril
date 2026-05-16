import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronDoubleLeftIcon,
  ChevronDoubleRightIcon,
} from "@heroicons/react/24/outline";

export default function Pagination({ 
  page, 
  totalPage, 
  onChange,
  showFirstLast = true,
  showItemsPerPage = false,
  itemsPerPage = 10,
  onItemsPerPageChange,
  totalItems = 0,
  siblingCount = 1,
}) {
  
  // Generate page numbers to display
  const getPageNumbers = () => {
    const totalPages = totalPage;
    const currentPage = page;
    const siblings = siblingCount;
    
    const totalPageNumbers = siblings * 2 + 5; // first + last + current + siblings*2
    const pageNumbers = [];
    
    if (totalPages <= totalPageNumbers) {
      // Show all pages
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      // Calculate left and right siblings
      const leftSiblingIndex = Math.max(currentPage - siblings, 1);
      const rightSiblingIndex = Math.min(currentPage + siblings, totalPages);
      
      const shouldShowLeftDots = leftSiblingIndex > 2;
      const shouldShowRightDots = rightSiblingIndex < totalPages - 1;
      
      // First page
      pageNumbers.push(1);
      
      // Left dots
      if (shouldShowLeftDots) {
        pageNumbers.push('...');
      }
      
      // Middle pages
      for (let i = leftSiblingIndex; i <= rightSiblingIndex; i++) {
        if (i !== 1 && i !== totalPages) {
          pageNumbers.push(i);
        }
      }
      
      // Right dots
      if (shouldShowRightDots) {
        pageNumbers.push('...');
      }
      
      // Last page
      if (totalPages !== 1) {
        pageNumbers.push(totalPages);
      }
    }
    
    return pageNumbers;
  };

  const pageNumbers = getPageNumbers();
  
  // Calculate range info
  const startItem = (page - 1) * itemsPerPage + 1;
  const endItem = Math.min(page * itemsPerPage, totalItems);
  
  return (
    <div className="flex flex-col items-center justify-between gap-4 mt-6 sm:flex-row">
      {/* Info text */}
      {totalItems > 0 && (
        <div className="text-sm text-gray-400">
          Menampilkan <span className="font-medium text-white">{startItem}</span> -{' '}
          <span className="font-medium text-white">{endItem}</span> dari{' '}
          <span className="font-medium text-white">{totalItems}</span> data
        </div>
      )}
      
      <div className="flex items-center gap-1">
        {/* First Page Button */}
        {showFirstLast && (
          <button
            onClick={() => onChange(1)}
            disabled={page === 1}
            className="flex items-center justify-center w-8 h-8 text-sm font-medium text-gray-400 transition-colors rounded-lg disabled:opacity-40 disabled:cursor-not-allowed hover:text-white bg-white/5 hover:bg-white/10"
            aria-label="First page"
          >
            <ChevronDoubleLeftIcon className="w-4 h-4" />
          </button>
        )}
        
        {/* Previous Button */}
        <button
          onClick={() => onChange(page - 1)}
          disabled={page === 1}
          className="flex items-center justify-center w-8 h-8 text-sm font-medium text-gray-400 transition-colors rounded-lg disabled:opacity-40 disabled:cursor-not-allowed hover:text-white bg-white/5 hover:bg-white/10"
          aria-label="Previous page"
        >
          <ChevronLeftIcon className="w-4 h-4" />
        </button>
        
        {/* Page Numbers */}
        {pageNumbers.map((item, index) => {
          if (item === '...') {
            return (
              <span
                key={`dots-${index}`}
                className="flex items-center justify-center w-8 h-8 text-sm text-gray-500"
              >
                ...
              </span>
            );
          }
          
          const isActive = item === page;
          return (
            <button
              key={item}
              onClick={() => onChange(item)}
              className={`flex items-center justify-center w-8 h-8 text-sm font-medium transition-all rounded-lg ${
                isActive
                  ? "bg-[#D4AF37] text-black shadow-md scale-105"
                  : "text-gray-400 hover:text-white bg-white/5 hover:bg-white/10"
              }`}
            >
              {item}
            </button>
          );
        })}
        
        {/* Next Button */}
        <button
          onClick={() => onChange(page + 1)}
          disabled={page === totalPage}
          className="flex items-center justify-center w-8 h-8 text-sm font-medium text-gray-400 transition-colors rounded-lg disabled:opacity-40 disabled:cursor-not-allowed hover:text-white bg-white/5 hover:bg-white/10"
          aria-label="Next page"
        >
          <ChevronRightIcon className="w-4 h-4" />
        </button>
        
        {/* Last Page Button */}
        {showFirstLast && (
          <button
            onClick={() => onChange(totalPage)}
            disabled={page === totalPage}
            className="flex items-center justify-center w-8 h-8 text-sm font-medium text-gray-400 transition-colors rounded-lg disabled:opacity-40 disabled:cursor-not-allowed hover:text-white bg-white/5 hover:bg-white/10"
            aria-label="Last page"
          >
            <ChevronDoubleRightIcon className="w-4 h-4" />
          </button>
        )}
      </div>
      
      {/* Items per page selector */}
      {showItemsPerPage && onItemsPerPageChange && (
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-400">Tampilkan</span>
          <select
            value={itemsPerPage}
            onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
            className="px-2 py-1 text-sm text-white rounded-lg bg-white/5 border border-white/10 focus:outline-none focus:border-[#D4AF37]"
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
          <span className="text-sm text-gray-400">data per halaman</span>
        </div>
      )}
    </div>
  );
}

// ================= SIMPLE PAGINATION (tanpa style tambahan) =================
export function SimplePagination({ page, totalPage, onChange }) {
  return (
    <div className="flex items-center justify-center gap-2 mt-6">
      <button
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium transition-colors rounded-lg disabled:opacity-40 disabled:cursor-not-allowed text-gray-400 hover:text-white bg-white/5 hover:bg-white/10"
      >
        <ChevronLeftIcon className="w-4 h-4" />
        Sebelumnya
      </button>
      
      <span className="text-sm text-gray-400">
        Halaman <span className="font-medium text-white">{page}</span> dari{' '}
        <span className="font-medium text-white">{totalPage}</span>
      </span>
      
      <button
        onClick={() => onChange(page + 1)}
        disabled={page === totalPage}
        className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium transition-colors rounded-lg disabled:opacity-40 disabled:cursor-not-allowed text-gray-400 hover:text-white bg-white/5 hover:bg-white/10"
      >
        Selanjutnya
        <ChevronRightIcon className="w-4 h-4" />
      </button>
    </div>
  );
}

// ================= COMPACT PAGINATION =================
export function CompactPagination({ page, totalPage, onChange }) {
  const [inputPage, setInputPage] = useState(page);
  
  useEffect(() => {
    setInputPage(page);
  }, [page]);
  
  const handleGoToPage = () => {
    let targetPage = parseInt(inputPage);
    if (isNaN(targetPage)) targetPage = page;
    targetPage = Math.max(1, Math.min(targetPage, totalPage));
    onChange(targetPage);
  };
  
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleGoToPage();
    }
  };
  
  return (
    <div className="flex items-center justify-center gap-3 mt-6">
      <button
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        className="p-1.5 transition-colors rounded-lg disabled:opacity-40 disabled:cursor-not-allowed text-gray-400 hover:text-white bg-white/5 hover:bg-white/10"
      >
        <ChevronLeftIcon className="w-4 h-4" />
      </button>
      
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-400">Halaman</span>
        <input
          type="number"
          value={inputPage}
          onChange={(e) => setInputPage(e.target.value)}
          onBlur={handleGoToPage}
          onKeyPress={handleKeyPress}
          min={1}
          max={totalPage}
          className="w-16 px-2 py-1 text-sm text-center text-white rounded-lg bg-white/5 border border-white/10 focus:outline-none focus:border-[#D4AF37]"
        />
        <span className="text-sm text-gray-400">dari {totalPage}</span>
      </div>
      
      <button
        onClick={() => onChange(page + 1)}
        disabled={page === totalPage}
        className="p-1.5 transition-colors rounded-lg disabled:opacity-40 disabled:cursor-not-allowed text-gray-400 hover:text-white bg-white/5 hover:bg-white/10"
      >
        <ChevronRightIcon className="w-4 h-4" />
      </button>
    </div>
  );
}