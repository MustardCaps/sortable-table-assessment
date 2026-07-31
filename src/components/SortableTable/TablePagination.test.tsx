import { render, screen } from '@testing-library/react';
import TablePagination from './TablePagination';

describe('TablePagination', () => {
  it('renders successfully', () => {
    render(
      <TablePagination
        currentPage={1}
        pageSize={10}
        totalPages={5}
        onPageChange={jest.fn()}
      />,
    );

    expect(screen.getByText(/Per page/i)).toBeInTheDocument();
    expect(screen.getByText(/Page 1 of 5/i)).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toBeInTheDocument();
    expect(screen.getAllByRole('button')).toHaveLength(2);
  });
});
