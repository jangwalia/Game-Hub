import { useState, useEffect } from "react";
import apiClient from "../services/api-client";
import type { Game, GameListResponse } from "../types/gameListType";

function useGames() {
  const [gameData, setGameData] = useState<Game[]>([]);
  const [error, setError] = useState();
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    apiClient
      .get<GameListResponse>("/games")
      .then((res) => setGameData(res.data.results))
      .catch((err) => setError(err));
  }, []);
  return { gameData, error, loading };
}

export default useGames;
