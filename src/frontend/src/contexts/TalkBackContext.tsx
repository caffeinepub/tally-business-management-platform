import React, { createContext, useContext, useEffect, ReactNode } from 'react';
import { useTalkBack, UseTalkBackReturn } from '../hooks/useTalkBack';

const TalkBackContext = createContext<UseTalkBackReturn | null>(null);

export function TalkBackProvider({ children }: { children: ReactNode }) {
  const talkBack = useTalkBack();

  // Load saved preferences from localStorage
  useEffect(() => {
    const savedConfig = localStorage.getItem('talkback-config');
    if (savedConfig) {
      try {
        const config = JSON.parse(savedConfig);
        talkBack.setConfig(config);
      } catch (error) {
        console.error('Failed to load TalkBack config:', error);
      }
    }
  }, []);

  // Save preferences to localStorage when config changes
  useEffect(() => {
    localStorage.setItem('talkback-config', JSON.stringify(talkBack.config));
  }, [talkBack.config]);

  return (
    <TalkBackContext.Provider value={talkBack}>
      {children}
    </TalkBackContext.Provider>
  );
}

export function useTalkBackContext(): UseTalkBackReturn {
  const context = useContext(TalkBackContext);
  if (!context) {
    throw new Error('useTalkBackContext must be used within TalkBackProvider');
  }
  return context;
}
