import { useState, useEffect } from "react";
import apiClient from "../services/api-client";
import type { Game, GameListResponse } from "../types/gameListType";
import { CanceledError } from "axios";
import type { GameQuery } from "../types/gameListType";

function useGames(gameQuery: GameQuery) {
  const [gameData, setGameData] = useState<Game[]>([]);
  const [error, setError] = useState();
  const [loading, setLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const { page, platform, genreId, searchText, sortOrder } = gameQuery;
  const PAGE_SIZE = 20;
  useEffect(() => {
    setLoading(true);
    const controller = new AbortController();
    apiClient
      .get<GameListResponse>("/games", {
        signal: controller.signal,
        params: {
          page: page,
          page_size: PAGE_SIZE,
          genres: genreId ?? undefined,
          parent_platforms: platform,
          ordering: sortOrder || undefined,
          search: searchText || undefined,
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
  }, [page, genreId, platform, sortOrder, searchText]);

  const totalPages = Math.ceil(totalCount / 20);
  return { gameData, error, loading, totalPages };
}

export default useGames;
