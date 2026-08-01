import { render, screen } from '@testing-library/react';
import SortableTable from './SortableTable';
import { SortOrder } from '../../api/getCities';

describe('SortableTable', () => {
  it('renders', () => {
    render(
      <SortableTable<{ city: string }>
        data={[]}
        columns={[
          {
            accessorKey: 'city',
            label: 'City',
            sortable: true,
            cell: (row) => row.city,
          },
        ]}
        currentPage={1}
        pageSize={10}
        totalPages={1}
        onPageChange={jest.fn()}
        onSortClick={jest.fn()}
        sortBy={null}
        sortOrder={SortOrder.None}
      />,
    );

    expect(screen.getByText('City')).toBeInTheDocument();
  });
});
