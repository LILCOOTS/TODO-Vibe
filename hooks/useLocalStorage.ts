"use client";

import { useState, useEffect } from "react";

function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void] {
    // Initialize state — SSR safe: start with initialValue, hydrate on mount
    const [storedValue, setStoredValue] = useState<T>(initialValue);
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        // Only runs on the client, after mount
        try {
            const item = window.localStorage.getItem(key);
            if (item !== null) {
                setStoredValue(JSON.parse(item));
            }
        } catch (error) {
            console.warn(`useLocalStorage: could not read key "${key}"`, error);
        }
        setHydrated(true);
    }, [key]);

    const setValue = (value: T | ((prev: T) => T)) => {
        try {
            const valueToStore =
                typeof value === "function"
                    ? (value as (prev: T) => T)(storedValue)
                    : value;
            setStoredValue(valueToStore);
            if (typeof window !== "undefined") {
                window.localStorage.setItem(key, JSON.stringify(valueToStore));
            }
        } catch (error) {
            console.warn(`useLocalStorage: could not write key "${key}"`, error);
        }
    };

    return [storedValue, setValue];
}

export { useLocalStorage };
export type { };
