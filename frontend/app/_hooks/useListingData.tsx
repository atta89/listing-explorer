"use client";

import {
  Dispatch,
  PropsWithChildren,
  SetStateAction,
  createContext,
  useContext,
  useState,
} from "react";
import { ListingResponse, WebResponse } from "../_queries";

type ContextProps = {
  result: WebResponse<ListingResponse[]> | null;
  setResult: Dispatch<SetStateAction<WebResponse<ListingResponse[]> | null>>;
};

const ListingsContext = createContext({} as ContextProps);

export const ListingDataProvider = ({ children }: PropsWithChildren) => {
  const [result, setResult] = useState<WebResponse<ListingResponse[]> | null>(
    null
  );

  return (
    <ListingsContext.Provider value={{ result, setResult }}>
      {children}
    </ListingsContext.Provider>
  );
};

export const useListingData = () => useContext(ListingsContext);
