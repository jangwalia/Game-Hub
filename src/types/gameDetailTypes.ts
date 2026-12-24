export interface GameDetailsResponse {
  id: number;
  name: string;
  description: string;
  description_raw?: string;
  background_image: string | null;
  background_image_additional: string | null;
  released: string | null;
  rating: number;
  metacritic: number | null;
  playtime: number;
  website: string;
}
