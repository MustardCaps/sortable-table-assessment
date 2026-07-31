import React from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import styles from "./TablePagination.module.css";

export interface ITablePaginationProps {
  currentPage: number;
  pageSize: number;
  pageSizeOptions?: number[];
  totalPages: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
}

export const DEFAULT_PAGE_SIZE_OPTIONS = [10, 20, 50]; // defaults outside of function to avoid reference re-creation

function TablePagination({
  currentPage,
  pageSize,
  pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS,
  totalPages,
  onPageChange,
  onPageSizeChange,
}: ITablePaginationProps) {
  return (
    <nav className={styles.tableFooter}>
      <div>
        <label>
          Per page
          <select
            value={pageSize}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              onPageSizeChange?.(Number(e.target.value))
            }
          >
            {pageSizeOptions.map((size) => {
              return (
                <option key={size} value={size}>
                  {size}
                </option>
              );
            })}
          </select>
        </label>
      </div>
      <div className={styles.pageControls}>
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Previous page"
        >
          <FiChevronLeft aria-hidden="true" focusable="false" />
        </button>
        Page {currentPage} of {totalPages}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Next page"
        >
          <FiChevronRight aria-hidden="true" focusable="false" />
        </button>
      </div>
    </nav>
  );
}

TablePagination.displayName = "TablePagination";

export default TablePagination;
