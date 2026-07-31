import React from "react";

import TablePagination, {
  ITablePaginationProps,
  DEFAULT_PAGE_SIZE_OPTIONS,
} from "./TablePagination";
import { City } from "../../api/getCities";
import TableMessage, { TableMessageVariant } from "./TableMessage";

import styles from "./SortableTable.module.css";

export interface ISortableTableProps extends ITablePaginationProps {
  data: City[];
  errorMessage?: string | null;
}

function SortableTable({
  data,
  errorMessage,
  currentPage,
  pageSize,
  pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS,
  totalPages,
  onPageChange,
  onPageSizeChange,
}: ISortableTableProps) {
  const messageVariant = errorMessage
    ? TableMessageVariant.Error
    : TableMessageVariant.Empty;

  return (
    <div className={styles.tableContainer}>
      <table className={styles.dataTable}>
        <thead>
          <tr>
            <th>name</th>
            <th>country</th>
            <th>capital</th>
            <th>population</th>
          </tr>
        </thead>

        <tbody>
          {data.length === 0 || errorMessage ? (
            <tr>
              <td colSpan={4}>
                <TableMessage variant={messageVariant} message={errorMessage} />
              </td>
            </tr>
          ) : (
            data.map(({ id, name, country, capital, population }) => {
              return (
                <tr key={id}>
                  <td>{name}</td>
                  <td>{country}</td>
                  <td>{capital}</td>
                  <td>{population}</td>
                </tr>
              );
            })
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

SortableTable.displayName = "SortableTable";

export default SortableTable;
