import { createContext, useReducer } from 'react';
import { DashboardReducer } from './DashboardReducer';
import initialLayout from '../data/initial-layout.json';

export const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const [layout, dispatch] = useReducer(DashboardReducer, initialLayout);

  return (
    <DashboardContext.Provider value={{ layout, dispatch }}>
      {children}
    </DashboardContext.Provider>
  );
};