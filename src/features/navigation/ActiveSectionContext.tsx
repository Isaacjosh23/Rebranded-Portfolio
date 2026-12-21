"use client";

import { createContext, useContext, type ReactNode } from "react";
import useActiveSection from "./useActiveSection";

const ActiveSectionContext = createContext<string | null | undefined>(
  undefined,
);

type ActiveSectionProviderProps = {
  sectionIds: readonly string[];
  children: ReactNode;
};

// Shares the on-screen section with the desktop links and the mobile menu.
function ActiveSectionProvider({
  sectionIds,
  children,
}: ActiveSectionProviderProps) {
  const activeId = useActiveSection(sectionIds);

  return (
    <ActiveSectionContext.Provider value={activeId}>
      {children}
    </ActiveSectionContext.Provider>
  );
}

export function useActiveSectionId() {
  const activeId = useContext(ActiveSectionContext);
  if (activeId === undefined) {
    throw new Error(
      "useActiveSectionId must be used inside ActiveSectionProvider",
    );
  }
  return activeId;
}

export default ActiveSectionProvider;
