import { useCallback } from 'react';
import { useStore } from '../store';
import { performSearch } from '../api/apiClient';

export function useSearch(projectId: string, query: string) {
  const searchResults = useStore((s) => s.searchResults);
  const setSearchResults = useStore((s) => s.setSearchResults);

  const startSearch = useCallback(async () => {
    const result = await performSearch(projectId, query);
    setSearchResults(result.results);
  }, [projectId, query, setSearchResults]);

  return {
    searchResults,
    startSearch,
  };
}
