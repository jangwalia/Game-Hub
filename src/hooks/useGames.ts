import { useQuery } from "@tanstack/react-query";
import apiClient from "../services/api-client";
import type { GameListResponse, GameQuery } from "../types/gameListType";

const PAGE_SIZE = 20;

function useGames(gameQuery: GameQuery) {
  const { page, platform, genreId, searchText, sortOrder } = gameQuery;

  return useQuery({
    queryKey: ["games", gameQuery],
    queryFn: ({ signal }) =>
      apiClient
        .get<GameListResponse>("/games", {
          signal,
          params: {
            page,
            page_size: PAGE_SIZE,
            genres: genreId ?? undefined,
            parent_platforms: platform ?? undefined,
            ordering: sortOrder || undefined,
            search: searchText || undefined,
          },
        })
        .then((res) => res.data),
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });
}

export default useGames;
