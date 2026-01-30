import React, { createContext, useContext, useState, ReactNode } from "react";
import type { CompassPreferences } from "@/types";

interface CompassContextType {
  preferences: CompassPreferences;
  setMoods: (moods: string[]) => void;
  setSeason: (season: string | null) => void;
  setIntensity: (intensity: string | null) => void;
  resetPreferences: () => void;
}

const CompassContext = createContext<CompassContextType | undefined>(undefined);

export const useCompass = () => {
  const context = useContext(CompassContext);
  if (!context) {
    throw new Error("useCompass must be used within CompassProvider");
  }
  return context;
};

interface CompassProviderProps {
  children: ReactNode;
}

const initialPreferences: CompassPreferences = {
  moods: [],
  season: null,
  intensity: null,
};

export const CompassProvider: React.FC<CompassProviderProps> = ({ children }) => {
  const [preferences, setPreferences] = useState<CompassPreferences>(initialPreferences);

  const setMoods = (moods: string[]) => {
    setPreferences((prev) => ({ ...prev, moods }));
  };

  const setSeason = (season: string | null) => {
    setPreferences((prev) => ({ ...prev, season }));
  };

  const setIntensity = (intensity: string | null) => {
    setPreferences((prev) => ({ ...prev, intensity }));
  };

  const resetPreferences = () => {
    setPreferences(initialPreferences);
  };

  return (
    <CompassContext.Provider
      value={{
        preferences,
        setMoods,
        setSeason,
        setIntensity,
        resetPreferences,
      }}
    >
      {children}
    </CompassContext.Provider>
  );
};
