"use client";
import useSWR from 'swr'

const fetcher = (u:string) => fetch(u).then(r => r.json())

import { createContext, useContext, useState, ReactNode, lazy } from 'react';

interface SourceContextType {
  source: string;
}

const SourceContext = createContext<SourceContextType | undefined>(undefined);

export function useSource() {
  const context = useContext(SourceContext);
  if (!context) {
    throw new Error('useSource must be used within a source provider');
  }
  return context;
}

interface SourceProviderProps {
  children: ReactNode;
}

export function SourceProvider({ children }: SourceProviderProps) {
    let [ srcip, setSrc ] = useState("unknown")
  let { data, error } = useSWR('/api/zuproxy?method=backend', fetcher)
    if (error) {
        console.error('Error fetching backend:', error)
    } else {
        if (!data) {
            data = { message: 'http://[fd7a:115c:a1e0::de01:2b3a]:8080/' }
        }
        let { data: ip, error: error2} = useSWR(data.message + 'ip', fetcher)
        if (error2) {
            console.error('Error fetching backend:', error2)
        } else {
            if (!ip) {
                ip = {ip:"[unknown]"}
            }
            const outIP = ip.ip.split('[')[1].split(']')[0]
            if (outIP !== srcip) {
                setSrc(outIP)
            }
        }
    }

  return (
    <SourceContext.Provider value={{ source: srcip }}>
      {children}
    </SourceContext.Provider>
  );
} 