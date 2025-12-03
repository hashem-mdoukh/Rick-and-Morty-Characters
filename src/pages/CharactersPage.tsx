import { useState, useCallback } from 'react';
import { CharacterCard, SearchBar, Pagination, LoadingSpinner } from '../components';
import { useCharacters } from '../hooks/useQueries';
import type { CharacterFilters } from '../types';

export const CharactersPage: React.FC = () => {
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<CharacterFilters>({});

  const { data, isLoading, error } = useCharacters(page, filters);

  const handleSearch = useCallback((query: string) => {
    setPage(1);
    if (query.trim()) {
      setFilters({ name: query });
    } else {
      setFilters({});
    }
  }, []);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-red-600 mb-2">Error loading characters</h2>
          <p className="text-gray-600">{error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-12">
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-black text-gray-900 mb-3 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">Rick and Morty Characters</h1>
          <p className="text-xl text-gray-600 font-medium">Explore the vast universe of characters</p>
        </div>

        <SearchBar onSearch={handleSearch} isLoading={isLoading} />

        {isLoading && <LoadingSpinner />}

        {data && !isLoading && (
          <>
            <div className="mb-8 text-center">
              <p className="text-lg font-bold text-gray-700 inline-block bg-blue-50 px-6 py-2 rounded-full">
                Found <span className="text-blue-600">{data.info.count}</span> characters
                {filters.name && <span className="text-gray-600"> matching "<span className="font-bold">{filters.name}</span>"</span>}
              </p>
            </div>

            {data.results.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
                  {data.results.map((character) => (
                    <CharacterCard key={character.id} character={character} />
                  ))}
                </div>

                <Pagination
                  currentPage={page}
                  totalPages={data.info.pages}
                  onPageChange={handlePageChange}
                  isLoading={isLoading}
                />
              </>
            ) : (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <p className="text-xl text-gray-600 font-semibold">No characters found</p>
                <p className="text-gray-500 mt-2">Try a different search to explore more characters</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
