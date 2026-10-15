import { getCities, SearchOptions } from "./getCities";

// searchCities is a thin orchestration layer over the raw getCities API call;
// in production I'd likely wrap this with TanStack Query or similar for caching,
// deduplication, and stale-while-revalidate behavior rather than the plain useEffect-driven
// fetch used here
export async function searchCities({
  currentPage,
  pageSize,
  searchTerm,
  sortBy,
  sortOrder,
}: Pick<SearchOptions, "searchTerm" | "sortBy" | "sortOrder"> & {
  currentPage: number;
  pageSize: number;
}) {
  const { cities, totalSize } = await getCities({
    limit: pageSize,
    offset: (currentPage - 1) * pageSize,
    searchTerm,
    sortBy,
    sortOrder,
  });
  return { cities, totalPages: Math.ceil(totalSize / pageSize) };
}
