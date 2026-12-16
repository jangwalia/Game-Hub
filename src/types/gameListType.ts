export interface Game {
  id: number;
  name: string;
}
export interface GameListResponse {
  count: number;
  results: Game[];
}
