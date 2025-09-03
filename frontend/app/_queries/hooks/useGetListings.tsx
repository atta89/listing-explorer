import { useCallback, useState } from "react";
import axios, { AxiosError } from "axios";

import { CompactListingResponse, WebResponse } from "../types";

const useListings = () => {
  const [data, setData] = useState<WebResponse<CompactListingResponse[]>>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<AxiosError<Error>>();

  const getListings = useCallback(
    async (
      params: URLSearchParams
    ): Promise<WebResponse<CompactListingResponse[]>> => {
      setLoading(true);
      try {
        const { data: result } = await axios.get<
          WebResponse<CompactListingResponse[]>
        >(`/listings?${params.toString()}`);
        setData(result);
        return result;
      } catch (err) {
        const errors = err as AxiosError<Error>;
        setError(errors);
        throw errors;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return {
    data,
    loading,
    error,
    getListings,
  };
};

export default useListings;
