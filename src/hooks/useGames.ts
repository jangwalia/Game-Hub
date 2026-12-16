import { useState, useEffect } from "react";
import apiClient from "../services/api-client";
import type { Game, GameListResponse } from "../types/gameListType";
import { CanceledError } from "axios";

function useGames() {
  const [gameData, setGameData] = useState<Game[]>([]);
  const [error, setError] = useState();
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    const controller = new AbortController();
    apiClient
      .get<GameListResponse>("/games", { signal: controller.signal })
      .then((res) => {
        setGameData(res.data.results);
        setLoading(false);
      })
      .catch((err) => {
        if (err instanceof CanceledError) return;
        setError(err.message);
      });
  }, []);
  return { gameData, error, loading };
}

export default useGames;
