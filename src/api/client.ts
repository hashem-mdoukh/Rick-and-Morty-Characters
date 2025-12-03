import type { Character, Episode, ApiResponse, CharacterFilters } from '../types';

const BASE_URL = 'https://rickandmortyapi.com/api';

class RickAndMortyAPI {
  private baseUrl: string = BASE_URL;

  async getCharacters(page: number = 1, filters?: CharacterFilters): Promise<ApiResponse<Character>> {
    const params = new URLSearchParams();
    params.append('page', page.toString());

    if (filters?.name) {
      params.append('name', filters.name);
    }
    if (filters?.status) {
      params.append('status', filters.status);
    }
    if (filters?.species) {
      params.append('species', filters.species);
    }
    if (filters?.type) {
      params.append('type', filters.type);
    }
    if (filters?.gender) {
      params.append('gender', filters.gender);
    }

    const response = await fetch(`${this.baseUrl}/character?${params}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch characters: ${response.statusText}`);
    }
    return response.json();
  }

  async getCharacterById(id: number): Promise<Character> {
    const response = await fetch(`${this.baseUrl}/character/${id}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch character: ${response.statusText}`);
    }
    return response.json();
  }

  async getCharactersByIds(ids: number[]): Promise<Character[]> {
    const response = await fetch(`${this.baseUrl}/character/${ids.join(',')}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch characters: ${response.statusText}`);
    }
    return response.json();
  }

  async getEpisodeById(id: number): Promise<Episode> {
    const response = await fetch(`${this.baseUrl}/episode/${id}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch episode: ${response.statusText}`);
    }
    return response.json();
  }

  async getEpisodesByIds(ids: number[]): Promise<Episode | Episode[]> {
    const response = await fetch(`${this.baseUrl}/episode/${ids.join(',')}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch episodes: ${response.statusText}`);
    }
    return response.json();
  }

  extractIdFromUrl(url: string): number {
    const parts = url.split('/');
    return parseInt(parts[parts.length - 1], 10);
  }
}

export const rickAndMortyAPI = new RickAndMortyAPI();
