import { createContext, useContext, useState } from 'react';

const SplashContext = createContext({
  revealed: false,
  setRevealed: () => {},
});

export function SplashProvider({ children }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <SplashContext.Provider value={{ revealed, setRevealed }}>
      {children}
    </SplashContext.Provider>
  );
}

export function useSplash() {
  return useContext(SplashContext);
}