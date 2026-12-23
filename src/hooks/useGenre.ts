import { useState, useEffect } from "react";
import type { GenereListResponse, Genre } from "../types/gameListType";
import apiClient from "../services/api-client";
import { CanceledError } from "axios";

function useGenre() {
  const [genreData, setGenreData] = useState<Genre[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const controller = new AbortController();
    apiClient
      .get<GenereListResponse>("/genres", {
        signal: controller.signal,
      })
      .then((res) => {
        setLoading(false);
        setGenreData(res.data.results);
      })
      .catch((err) => {
        if (err instanceof CanceledError) return;
        setLoading(false);
        setError(err.message);
      });
    return () => controller.abort();
  }, []);
  return { genreData, error, loading };
}

export default useGenre;
