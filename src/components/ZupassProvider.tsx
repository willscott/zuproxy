"use client";

import { createContext, useContext, useState, ReactNode, lazy } from 'react';
import { ZupassAuth } from './ZupassAuth';

interface ZupassContextType {
  isVerified: string;
  setIsVerified: (value: string) => void;
  setNeedAuth: (value: boolean) => void;
}

const ZupassContext = createContext<ZupassContextType | undefined>(undefined);

export function useZupass() {
  const context = useContext(ZupassContext);
  if (!context) {
    throw new Error('useZupass must be used within a ZupassProvider');
  }
  return context;
}

interface ZupassProviderProps {
  children: ReactNode;
  lazy?: boolean;
}

export function ZupassProvider({ children }: ZupassProviderProps) {
  const [isVerified, setIsVerified] = useState('');
  const [isNeedAuth, setIsNeedAuth] = useState(false);

  if (!isVerified && isNeedAuth) {
    return <ZupassAuth onVerified={(eid) => {setIsVerified(eid); setIsNeedAuth(false);}} />;
  }

  return (
    <ZupassContext.Provider value={{ isVerified, setIsVerified, setNeedAuth: setIsNeedAuth }}>
      {children}
    </ZupassContext.Provider>
  );
} 