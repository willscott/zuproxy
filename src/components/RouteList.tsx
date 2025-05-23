"use client";

import { useState, useEffect } from 'react'
import useSWR from 'swr'
import { useSource } from './SourceProvider';


const fetcher = (url :string) => fetch(url).then((res) => res.json())

export default function RouteList() {
    let srcip = useSource().source
    const { data: src, error:error3 } = useSWR('/api/zuproxy?method=route&src=' + srcip, fetcher)
    if (error3) {
        console.error('Error fetching backend:', error3)
        return <p>Failed...</p>
        return
    }
    if (!src) {
        return <p>Loading...</p>
    }

  return <div className="flex flex-col gap-4">{
    src.map((route:any) => (
        <div key={route.ip} className='h-40 items-center justify-between rounded-md border border-input bg-background px-3 py-2 ring-offset-background'>
            <h2 className="text-lg font-bold">{route.name}</h2>
            <button className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={
                () => {
                    fetch('/api/zuproxy?method=use&src=' + srcip + '&dst=' + route.ip, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            route: route.ip,
                        }),
                    }).then((res) => {
                        if (res.status === 200) {
                            console.log('Route set');
                        } else {
                            console.log('Error setting route');
                        }
                    })
                }
            }>Use</button>
        </div>
    ))
  }</div>
}