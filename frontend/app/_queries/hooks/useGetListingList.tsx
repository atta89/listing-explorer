import { useCallback, useState } from "react";
import axios, { AxiosError } from "axios";

import { Error, ListingResponse, WebResponse } from "../types";

const useListingList = () => {
  const [data, setData] = useState<WebResponse<ListingResponse[]>>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<AxiosError<Error>>();

  const getListingList = useCallback(
    async (
      params?: URLSearchParams
    ): Promise<WebResponse<ListingResponse[]>> => {
      setLoading(true);
      try {
        const { data: result } = await axios.get<
          WebResponse<ListingResponse[]>
        >(`/listings/list${params ? `?${params.toString()}` : ""}`);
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
    getListingList,
  };
};

export default useListingList;
