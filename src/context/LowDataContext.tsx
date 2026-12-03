import React, { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "vejagam_low_data_mode";

interface LowDataContextValue {
  lowDataMode: boolean;
  toggleLowDataMode: () => void;
  setLowDataMode: (value: boolean) => void;
}

const LowDataContext = createContext<LowDataContextValue | undefined>(undefined);

function getInitialLowDataMode(): boolean {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved !== null) {
      return saved === "true";
    }
    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    return Boolean(nav.connection?.saveData);
  } catch {
    return false;
  }
}

export const LowDataProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lowDataMode, setLowDataModeState] = useState<boolean>(
    getInitialLowDataMode
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, String(lowDataMode));
    } catch {
      // Ignore storage errors in restricted environments
    }

    if (lowDataMode) {
      document.documentElement.setAttribute("data-low-data", "true");
    } else {
      document.documentElement.removeAttribute("data-low-data");
    }
  }, [lowDataMode]);

  const setLowDataMode = (value: boolean) => setLowDataModeState(value);
  const toggleLowDataMode = () => setLowDataModeState((prev) => !prev);

  return (
    <LowDataContext.Provider
      value={{ lowDataMode, toggleLowDataMode, setLowDataMode }}
    >
      {children}
    </LowDataContext.Provider>
  );
};

export function useLowDataMode(): LowDataContextValue {
  const ctx = useContext(LowDataContext);
  if (!ctx) {
    throw new Error("useLowDataMode must be used within a LowDataProvider");
  }
  return ctx;
}
