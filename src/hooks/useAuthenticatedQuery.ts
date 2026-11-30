import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../config/axiosConfig";
import type { AxiosRequestConfig } from "axios";

/**
 * Fetches data from an authenticated endpoint with React Query.
 *
 * Sends a GET request through the shared `axiosInstance`, caches the response
 * under `queryKey`, and returns the response body (`response.data`).
 *
 * @param params - Query options.
 * @param params.queryKey - Cache key for this query.
 * @param params.url - Endpoint to request.
 * @param params.configObj - Axios request config (headers, params, and so on).
 * @returns The React Query result object (`data`, `isPending`, `error`, `refetch`, ...).
 *
 * @example
 * const { data, isPending, refetch } = useAuthenticatedQuery({
 *   queryKey: ['todos'],
 *   url: '/api/users/me?populate=todos',
 *   configObj: { headers: { Authorization: `Bearer ${userData?.jwt}` } },
 * });
 */

interface IAuthenticatedQuery {
  queryKey: string[];
  url: string;
  configObj: AxiosRequestConfig;
}
const useAuthenticatedQuery = ({
  queryKey,
  url,
  configObj,
}: IAuthenticatedQuery) => {
  return useQuery({
    queryKey,
    queryFn: async () => {
      const response = await axiosInstance.get(url, configObj);
      return response.data;
    },
  });
};

export default useAuthenticatedQuery;
