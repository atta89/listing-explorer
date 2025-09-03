"use client";

import {
  Dispatch,
  PropsWithChildren,
  SetStateAction,
  createContext,
  useContext,
  useState,
} from "react";

type ContextProps = {
  boundingBox: URLSearchParams | null;
  setBoundingBox: Dispatch<SetStateAction<URLSearchParams | null>>;
};

const BoundingBoxContext = createContext({} as ContextProps);

export const BoundingBoxProvider = ({ children }: PropsWithChildren) => {
  const [boundingBox, setBoundingBox] = useState<URLSearchParams | null>(null);

  return (
    <BoundingBoxContext.Provider value={{ boundingBox, setBoundingBox }}>
      {children}
    </BoundingBoxContext.Provider>
  );
};

export const useBoundingBox = () => useContext(BoundingBoxContext);
