import { useCallback, useState } from "react";
import axios, { AxiosError } from "axios";

import { ListingResponse, WebResponse } from "../types";

const useGetListingById = () => {
  const [data, setData] = useState<WebResponse<ListingResponse>>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<AxiosError<Error>>();

  const getListingById = useCallback(
    async (params: string): Promise<WebResponse<ListingResponse>> => {
      setLoading(true);
      try {
        const { data: result } = await axios.get<WebResponse<ListingResponse>>(
          `/listings/${params}`
        );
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
    getListingById,
  };
};

export default useGetListingById;
