import { useState, useEffect } from "react";
import apiClient from "../services/api-client";
import type { Game, GameListResponse } from "../types/gameListType";
import { CanceledError } from "axios";

function useGames(
  pageNumber: number,
  genreId: number | null,
  platformId: number | null,
  selectedSort: string,
  searchGame: string,
) {
  const [gameData, setGameData] = useState<Game[]>([]);
  const [error, setError] = useState();
  const [loading, setLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const PAGE_SIZE = 20;
  useEffect(() => {
    setLoading(true);
    const controller = new AbortController();
    apiClient
      .get<GameListResponse>("/games", {
        signal: controller.signal,
        params: {
          page: pageNumber,
          page_size: PAGE_SIZE,
          genres: genreId ?? undefined,
          parent_platforms: platformId,
          ordering: selectedSort || undefined,
          search: searchGame || undefined,
        },
      })
      .then((res) => {
        setGameData(res.data.results);
        setTotalCount(res.data.count);
        setLoading(false);
      })
      .catch((err) => {
        if (err instanceof CanceledError) return;
        setLoading(false);
        setError(err.message);
      });
  }, [pageNumber, genreId, platformId, selectedSort, searchGame]);

  const totalPages = Math.ceil(totalCount / 20);
  return { gameData, error, loading, totalPages };
}

export default useGames;
