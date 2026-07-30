import { useEffect, useCallback, useState } from 'react';

import type { City } from './api/getCities';
import { getCities } from './api/getCities';

import { RootLayout } from './features/RootLayout';

import SearchInput from './components/SearchInput/SearchInput';

const App = () => {
  const [cities, setCities] = useState<City[]>([]);
  const [error, setError] = useState<Error | null>(null);

  const runSearch = useCallback(async (term: string) => {
    try {
      const searchResult = await getCities({ searchTerm: term });
      setCities(searchResult);
    } catch (err) {
      if (err instanceof Error) {
        setError(err);
      } else {
        // Handle non-Error exceptions
        setError(new Error('An unexpected error occurred'));
      }
    }
  }, []);

  useEffect(() => {
    runSearch('');
  }, [runSearch]);

  return (
    <RootLayout>
      <h1>City List</h1>
      <SearchInput placeholder="Search for a city" onSearch={runSearch} />
      {error ? (
        <div>{`Eek! ${error.message}`}</div>
      ) : (
        <div>
          {cities.map((s) => (
            <div key={s.id}>{JSON.stringify(s)}</div>
          ))}
        </div>
      )}
    </RootLayout>
  );
};

export default App;
