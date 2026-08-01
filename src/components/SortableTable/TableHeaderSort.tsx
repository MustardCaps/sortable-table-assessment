import { FaSortUp, FaSortDown, FaSort } from 'react-icons/fa';
import { SortOrder } from '../../api/getCities';
import { Column } from './SortableTable';
import styles from './TableHeaderSort.module.css';

export interface ISortState<T> {
  sortBy: keyof T | null;
  sortOrder: SortOrder;
  onSortClick: (key: keyof T) => void;
}

// This is for TableHeaderSort specifically. It takes everything from
// ISortState<T> (all 3 fields) PLUS adds "column" on top.
export interface ITableHeaderSortProps<T> extends ISortState<T> {
  column: Column<T>;
}

function TableHeaderSort<T>({
  sortBy,
  sortOrder,
  onSortClick,
  column,
}: ITableHeaderSortProps<T>) {
  const isActive = sortBy === column.accessorKey;

  if (!column.sortable) return <th>{column.label}</th>;

  return (
    <th
      className={styles.tableHeader}
      aria-sort={
        isActive
          ? sortOrder === SortOrder.Desc
            ? 'descending'
            : 'ascending'
          : 'none'
      }
      onClick={() => {
        onSortClick(column.accessorKey);
      }}
    >
      {column.label}
      {isActive ? (
        sortOrder === SortOrder.Desc ? (
          <FaSortDown />
        ) : (
          <FaSortUp />
        )
      ) : (
        <FaSort />
      )}
    </th>
  );
}

export default TableHeaderSort;
