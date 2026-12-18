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
