import React from "react";

import TablePagination, {
  ITablePaginationProps,
  DEFAULT_PAGE_SIZE_OPTIONS,
} from "./TablePagination";
import TableMessage, { TableMessageVariant } from "./TableMessage";
import TableHeaderSort from "./TableHeaderSort";
import { SortOrder } from "../../api/getCities";
import { ISortState } from "./TableHeaderSort";

import styles from "./SortableTable.module.css";
import utils from "../../styles/utils.module.css";

export interface ISortableTableProps<T>
  extends ITablePaginationProps, ISortState<T> {
  data: T[];
  columns: Column<T>[];
  errorMessage?: string | null;
  title?: string | null;
}

export interface Column<T> {
  accessorKey: keyof T;
  label: string;
  sortable?: boolean;
  cell: (row: T) => React.ReactNode;
}

function SortableTable<T>({
  data,
  columns,
  errorMessage,
  title,
  currentPage,
  pageSize,
  pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS,
  totalPages,
  onPageChange,
  onPageSizeChange,
  onSortClick,
  sortBy = null,
  sortOrder = SortOrder.None,
}: ISortableTableProps<T>) {
  const messageVariant = errorMessage
    ? TableMessageVariant.Error
    : TableMessageVariant.Empty;

  return (
    <div className={styles.tableContainer}>
      <div className={styles.tableScrollWrapper}>
        <table className={styles.dataTable}>
          {title && <caption className={utils.visuallyHidden}>{title}</caption>}
          <thead>
            <tr>
              {columns.map((column) => {
                return (
                  <TableHeaderSort
                    key={column.label}
                    sortBy={sortBy}
                    sortOrder={sortOrder}
                    onSortClick={onSortClick}
                    column={column}
                  />
                );
              })}
            </tr>
          </thead>

          <tbody>
            {data.length === 0 || errorMessage ? (
              <tr>
                <td colSpan={columns.length}>
                  <TableMessage
                    variant={messageVariant}
                    message={errorMessage}
                  />
                </td>
              </tr>
            ) : (
              data.map((row, index) => (
                <tr key={index}>
                  {columns.map((column) => (
                    <td key={String(column.accessorKey)}>{column.cell(row)}</td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <TablePagination
        currentPage={currentPage}
        pageSize={pageSize}
        pageSizeOptions={pageSizeOptions}
        totalPages={totalPages}
        onPageChange={onPageChange}
        onPageSizeChange={onPageSizeChange}
      />
    </div>
  );
}

SortableTable.displayName = "SortableTable";

export default SortableTable;
