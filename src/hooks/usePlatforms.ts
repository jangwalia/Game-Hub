import { useState, useEffect } from "react";
import apiClient from "../services/api-client";
import type { Platform, PlatformListResponse } from "../types/gameListType";

function usePlatforms() {
  const [platforms, setPlatforms] = useState<Platform[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient
      .get<PlatformListResponse>("/platforms/lists/parents")
      .then((res) => setPlatforms(res.data.results))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return { platforms, error, loading };
}

export default usePlatforms;
