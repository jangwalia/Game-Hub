export interface Genre {
  id: number;
  name: string;
  image_background: string;
}

export interface Platform {
  name: string;
  slug: string;
}

export interface Game {
  id: number;
  name: string;
  background_image: string | null;
  metacritic: number | null;
  rating: number;
  genres: Genre[];
  parent_platforms: { platform: Platform }[];
}
export interface GameListResponse {
  count: number;
  results: Game[];
}

export interface GenereListResponse {
  count: number;
  results: Genre[];
}
export interface Platform {
  id: number;
  name: string;
  slug: string;
}

export interface PlatformListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Platform[];
}

export interface GameQuery {
  page: number;
  genreId: number | null;
  platform: number | null;
  sortOrder: string;
  searchText: string;
}
