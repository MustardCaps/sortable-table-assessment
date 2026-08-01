import { render, screen } from '@testing-library/react';
import TableHeaderSort from './TableHeaderSort';
import { SortOrder } from '../../api/getCities';

describe('TableHeaderSort', () => {
  it('renders', () => {
    render(
      <table>
        <thead>
          <tr>
            <TableHeaderSort
              sortBy={null}
              sortOrder={SortOrder.Asc}
              onSortClick={jest.fn()}
              column={{
                label: 'City',
                accessorKey: 'city',
                sortable: true,
                cell: (row) => row.city,
              }}
            />
          </tr>
        </thead>
      </table>,
    );

    expect(screen.getByText('City')).toBeInTheDocument();
  });
});
