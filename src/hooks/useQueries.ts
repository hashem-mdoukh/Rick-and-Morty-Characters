import { useQuery } from '@tanstack/react-query';
import type { UseQueryResult } from '@tanstack/react-query';
import { rickAndMortyAPI } from '../api/client';
import type { Character, Episode, ApiResponse, CharacterFilters } from '../types';

const QUERY_KEYS = {
  characters: {
    all: ['characters'] as const,
    list: (page: number, filters?: CharacterFilters) => [
      'characters',
      'list',
      { page, filters },
    ] as const,
  },
  character: {
    all: ['character'] as const,
    detail: (id: number) => ['character', 'detail', id] as const,
  },
  episodes: {
    all: ['episodes'] as const,
    detail: (id: number) => ['episodes', 'detail', id] as const,
    byIds: (ids: number[]) => ['episodes', 'byIds', ids] as const,
  },
};

export const useCharacters = (
  page: number = 1,
  filters?: CharacterFilters,
): UseQueryResult<ApiResponse<Character>, Error> => {
  return useQuery({
    queryKey: QUERY_KEYS.characters.list(page, filters),
    queryFn: () => rickAndMortyAPI.getCharacters(page, filters),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

export const useCharacter = (id: number): UseQueryResult<Character, Error> => {
  return useQuery({
    queryKey: QUERY_KEYS.character.detail(id),
    queryFn: () => rickAndMortyAPI.getCharacterById(id),
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
};

export const useEpisodesByIds = (ids: number[]): UseQueryResult<Episode | Episode[], Error> => {
  return useQuery({
    queryKey: QUERY_KEYS.episodes.byIds(ids),
    queryFn: () => rickAndMortyAPI.getEpisodesByIds(ids),
    staleTime: 1000 * 60 * 10, // 10 minutes
    enabled: ids.length > 0,
  });
};

export const useEpisode = (id: number): UseQueryResult<Episode, Error> => {
  return useQuery({
    queryKey: QUERY_KEYS.episodes.detail(id),
    queryFn: () => rickAndMortyAPI.getEpisodeById(id),
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
};

export { QUERY_KEYS };
