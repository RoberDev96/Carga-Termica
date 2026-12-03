import { useQuery } from "@tanstack/react-query";
import { fetchClimateData } from "../lib/nasaPowerApi";

interface ClimateData {
  lat: number;
  lon: number;
  enabled: boolean;
}

export function useClimateData({ lat, lon, enabled }: ClimateData) {
  const query = useQuery({
    queryKey: ["climate", lat, lon],
    queryFn: () => fetchClimateData(lat, lon),
    enabled: enabled && !isNaN(lat) && !isNaN(lon) && lat !== 0 && lon !== 0,
    staleTime: 2000 * 60 * 60,
    retry: 1,
  });

  return query;
}
