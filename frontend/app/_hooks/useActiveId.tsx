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
  activeId: bigint | null;
  setActiveId: Dispatch<SetStateAction<bigint | null>>;
};

const ActiveIdContext = createContext({} as ContextProps);

export const ActiveIdProvider = ({ children }: PropsWithChildren) => {
  const [activeId, setActiveId] = useState<bigint | null>(null);

  return (
    <ActiveIdContext.Provider value={{ activeId, setActiveId }}>
      {children}
    </ActiveIdContext.Provider>
  );
};

export const useActiveId = () => useContext(ActiveIdContext);
