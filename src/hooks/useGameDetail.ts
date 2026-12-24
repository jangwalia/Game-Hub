import { useQuery } from "@tanstack/react-query";
import apiClient from "../services/api-client";
import type { GameDetailsResponse } from "../types/gameDetailTypes";

function useGameDetails(id: string | undefined) {
  return useQuery({
    queryKey: ["gameDetails", id],
    queryFn: ({ signal }) =>
      apiClient
        .get<GameDetailsResponse>(`/games/${id}`, { signal })
        .then((res) => res.data),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });
}

export default useGameDetails;
