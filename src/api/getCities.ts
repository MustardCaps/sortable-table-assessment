import { cities } from "../data/worldcities/cities";
import type { CityRaw } from "../data/worldcities/cities";

// Enum as constant because we will need to share this with our column headers
export const SortOrder = {
  Asc: "asc",
  Desc: "desc",
  None: "none",
} as const;

export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];

export type SearchOptions = Partial<{
  limit: number;
  offset: number;
  searchTerm: string;
  sortBy: keyof City | null; // 'name', 'population', 'country'
  sortOrder: SortOrder;
}>;

export type City = {
  id: number;
  name: string;
  nameAscii: string;
  country: string;
  countryIso3: string;
  capital: string;
  population: number;
};

export type CitiesResult = {
  cities: City[];
  totalSize: number;
};

const collator = new Intl.Collator("en", { sensitivity: "base" });

export const getCities = async ({
  limit = 10000,
  offset = 0,
  sortBy = null,
  sortOrder = SortOrder.None,
  searchTerm,
}: SearchOptions = {}): Promise<CitiesResult> => {
  let filteredList: CityRaw[];
  if (!searchTerm) {
    filteredList = [...cities];
  } else {
    if (collator.compare(searchTerm, "error") === 0) {
      throw new Error("Something terrible just happened!");
    }

    filteredList = cities.filter(
      (c: CityRaw): boolean =>
        // City name
        collator.compare(c[2], searchTerm) === 0 ||
        // Country name
        collator.compare(c[3], searchTerm) === 0,
    );
  }

  const totalSize = filteredList.length; // capture before slicing - get the total list

  const rawKeyMap: Record<keyof City, number> = {
    id: 0,
    name: 1,
    nameAscii: 2,
    country: 3,
    countryIso3: 4,
    capital: 5,
    population: 6,
  };

  // Sorting after slice would result in order within only one page instead of the
  // full data set.
  // Ideally this would be a DB query with an index as opposed to in-memory sort.
  if (sortBy && sortOrder !== SortOrder.None) {
    const rawIndex = rawKeyMap[sortBy];

    filteredList.sort((a, b) => {
      const aVal = a[rawIndex];
      const bVal = b[rawIndex];

      let diff = 0;

      if (typeof aVal === "number" && typeof bVal === "number") {
        diff = aVal - bVal;
      } else {
        diff = collator.compare(String(aVal), String(bVal));
      }

      return sortOrder === SortOrder.Desc ? -diff : diff;
    });
  }

  const citiesList = filteredList
    .slice(offset, offset + limit)
    .map((row: CityRaw) => ({
      id: row[0],
      name: row[1],
      nameAscii: row[2],
      country: row[3],
      countryIso3: row[4],
      capital: row[5],
      population: row[6],
    }));

  // Returns total record count alongside the page, so callers can determine
  // hasNextPage without a second request.
  return {
    totalSize,
    cities: citiesList,
  };
};
