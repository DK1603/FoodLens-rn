import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type DietaryPreference = {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
};

type DietaryProfileContextType = {
  preferences: DietaryPreference[];
  togglePreference: (id: string) => void;
  savePreferences: () => Promise<void>;
  loadPreferences: () => Promise<void>;
};

const defaultPreferences: DietaryPreference[] = [
  { id: 'halal', label: 'Halal', description: 'No pork or alcohol', enabled: false },
  { id: 'vegan', label: 'Vegan', description: 'No animal products', enabled: false },
  { id: 'vegetarian', label: 'Vegetarian', description: 'No meat products', enabled: false },
  { id: 'glutenFree', label: 'Gluten-Free', description: 'No wheat, barley, rye', enabled: false },
  { id: 'dairyFree', label: 'Dairy-Free', description: 'No milk products', enabled: false },
  { id: 'peanutAllergy', label: 'Peanut Allergy', description: 'No peanuts', enabled: false },
];

const DietaryProfileContext = createContext<DietaryProfileContextType | undefined>(undefined);

export const DietaryProfileProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [preferences, setPreferences] = useState<DietaryPreference[]>(defaultPreferences);

  const togglePreference = (id: string) => {
    setPreferences(prev =>
      prev.map(pref =>
        pref.id === id ? { ...pref, enabled: !pref.enabled } : pref
      )
    );
  };

  const savePreferences = async () => {
    try {
      await AsyncStorage.setItem('dietaryPreferences', JSON.stringify(preferences));
    } catch (error) {
      console.error('Error saving preferences:', error);
    }
  };

  const loadPreferences = async () => {
    try {
      const savedPreferences = await AsyncStorage.getItem('dietaryPreferences');
      if (savedPreferences) {
        setPreferences(JSON.parse(savedPreferences));
      }
    } catch (error) {
      console.error('Error loading preferences:', error);
    }
  };

  useEffect(() => {
    loadPreferences();
  }, []);

  return (
    <DietaryProfileContext.Provider
      value={{
        preferences,
        togglePreference,
        savePreferences,
        loadPreferences,
      }}
    >
      {children}
    </DietaryProfileContext.Provider>
  );
};

export const useDietaryProfile = () => {
  const context = useContext(DietaryProfileContext);
  if (context === undefined) {
    throw new Error('useDietaryProfile must be used within a DietaryProfileProvider');
  }
  return context;
}; 