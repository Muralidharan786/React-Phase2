import { createContext } from "react";

export const AppContext = createContext(null);

export function AppProvider({ children }) {
  const user = "Shankar";

  return (
    <AppContext.Provider value={user}>
      {children}
    </AppContext.Provider>
  );
}
 