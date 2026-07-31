import { useEffect, useCallback, useState } from 'react';

import type { City } from './api/getCities';
import { searchCities } from './api/searchCities';

import { RootLayout } from './features/RootLayout';

import SearchInput from './components/SearchInput/SearchInput';
import SortableTable, {
  Column,
} from './components/SortableTable/SortableTable';

import { DEFAULT_PAGE_SIZE_OPTIONS } from './components/SortableTable/TablePagination';
import { SortOrder } from './api/getCities';

const columns: Column<City>[] = [
  {
    accessorKey: 'name',
    label: 'Name',
    sortable: true,
    cell: (row) => row.name,
  },
  {
    accessorKey: 'country',
    label: 'Country',
    sortable: true,
    cell: (row) => row.country,
  },
  {
    accessorKey: 'capital',
    label: 'Capital',
    sortable: true,
    cell: (row) => row.capital,
  },
  {
    accessorKey: 'population',
    label: 'Population',
    sortable: true,
    cell: (row) => row.population,
  },
];

const App = () => {
  const [cities, setCities] = useState<City[]>([]);
  const [error, setError] = useState<Error | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(
    DEFAULT_PAGE_SIZE_OPTIONS[0],
  );
  const [totalPages, setTotalPages] = useState<number>(0);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [sortBy, setSortBy] = useState<keyof City | null>(null);
  const [sortOrder, setSortOrder] = useState<SortOrder>(SortOrder.None);

  const onSearch = useCallback((term: string) => {
    setCurrentPage(1);
    setSearchTerm(term);
  }, []);

  const onPageSizeChange = useCallback((pageSize: number) => {
    setCurrentPage(1);
    setPageSize(pageSize);
  }, []);

  useEffect(() => {
    searchCities({ currentPage, pageSize, searchTerm, sortBy, sortOrder })
      .then(({ cities, totalPages }) => {
        setError(null);
        setCities(cities);
        setTotalPages(totalPages);
      })
      .catch((err) => {
        setError(
          err instanceof Error
            ? err
            : new Error('An unexpected error occurred'),
        );
      });
  }, [pageSize, currentPage, searchTerm, sortBy, sortOrder]);

  return (
    <RootLayout>
      <h1>City List</h1>
      <SearchInput placeholder="Search for a city" onSearch={onSearch} />
      <SortableTable
        data={cities}
        columns={columns}
        errorMessage={error?.message}
        title="City List"
        currentPage={currentPage}
        pageSize={pageSize}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        onPageSizeChange={onPageSizeChange}
      />
    </RootLayout>
  );
};

export default App;
