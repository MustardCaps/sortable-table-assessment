import { searchCities } from "./searchCities";
import { getCities, SortOrder } from "./getCities";

jest.mock("./getCities");

const mockedGetCities = getCities as jest.Mock;

describe("searchCities", () => {
  it("returns cities and totalPages", async () => {
    mockedGetCities.mockResolvedValue({
      cities: [{ name: "Seattle" }],
      totalSize: 25,
    });

    const result = await searchCities({
      currentPage: 1,
      pageSize: 10,
      searchTerm: "",
      sortBy: null,
      sortOrder: SortOrder.None,
    });

    expect(result).toEqual({
      cities: [{ name: "Seattle" }],
      totalPages: 3,
    });
  });
});
