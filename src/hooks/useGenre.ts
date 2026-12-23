import type { GenreListResponse, Genre } from "../types/gameListType";
import apiClient from "../services/api-client";

import { useQuery } from "@tanstack/react-query";

function useGenre() {
  return useQuery({
    queryKey: ["genre"],
    queryFn: ({ signal }) =>
      apiClient
        .get<GenreListResponse>("/genres", {
          signal,
        })
        .then((res) => res.data.results),
    staleTime: 24 * 60 * 60 * 1000,
    gcTime: 24 * 60 * 60 * 1000,
  });
}

export default useGenre;
