"use client";

import { useParams } from "next/navigation";
import {
  Dispatch,
  PropsWithChildren,
  SetStateAction,
  createContext,
  useContext,
  useState,
} from "react";

export type LayoutType = "split" | "map" | "grid";

type ContextProps = {
  layout: LayoutType;
  setLayout: Dispatch<SetStateAction<LayoutType>>;
};

const LayoutTypeContext = createContext({} as ContextProps);

export const LayoutTypeProvider = ({ children }: PropsWithChildren) => {
  const { id } = useParams();
  const [layout, setLayout] = useState<LayoutType>(id ? "grid" : "map");

  return (
    <LayoutTypeContext.Provider value={{ layout, setLayout }}>
      {children}
    </LayoutTypeContext.Provider>
  );
};

export const useLayoutType = () => useContext(LayoutTypeContext);
