import apiClient from "../services/api-client";
import type { PlatformListResponse } from "../types/gameListType";
import { useQuery } from "@tanstack/react-query";

function usePlatforms() {
  return useQuery({
    queryKey: ["platforms"],
    queryFn: ({ signal }) =>
      apiClient
        .get<PlatformListResponse>("/platforms/lists/parents", { signal })
        .then((res) => res.data.results),
    staleTime: 24 * 60 * 60 * 1000,
    gcTime: 24 * 60 * 60 * 1000,
  });
}

export default usePlatforms;
