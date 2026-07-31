import React from 'react';

import TablePagination, {
  ITablePaginationProps,
  DEFAULT_PAGE_SIZE_OPTIONS,
} from './TablePagination';
import TableMessage, { TableMessageVariant } from './TableMessage';

import styles from './SortableTable.module.css';
import utils from '../../styles/utils.module.css';

export interface ISortableTableProps<T> extends ITablePaginationProps {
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
}: ISortableTableProps<T>) {
  const messageVariant = errorMessage
    ? TableMessageVariant.Error
    : TableMessageVariant.Empty;

  return (
    <div className={styles.tableContainer}>
      <table className={styles.dataTable}>
        {title && <caption className={utils.visuallyHidden}>{title}</caption>}
        <thead>
          <tr>
            {columns.map(({ label, sortable }) => {
              console.log(sortable);
              return <th>{label}</th>;
            })}
          </tr>
        </thead>

        <tbody>
          {data.length === 0 || errorMessage ? (
            <tr>
              <td colSpan={columns.length}>
                <TableMessage variant={messageVariant} message={errorMessage} />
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

SortableTable.displayName = 'SortableTable';

export default SortableTable;
