import React, { createContext, useContext, useState } from "react";

interface useSidebarProps {
  expanded: boolean;
  toggleSidebar: () => void;
}

const SidebarContext = createContext<useSidebarProps | undefined>(undefined);

export const SidebarProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [expanded, setExpanded] = useState(false);
  const toggleSidebar = () => setExpanded((prev) => !prev);

  return (
    <SidebarContext.Provider value={{ expanded, toggleSidebar }}>
      {children}
    </SidebarContext.Provider>
  );
};

export const useSidebar = (): useSidebarProps => {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("Sidebar must be used within a SidebarProvider");
  }
  return context;
};
