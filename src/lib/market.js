"use client";

import { createContext, useContext } from "react";

const MarketContext = createContext("ug");

export function MarketProvider({ market, children }) {
  return <MarketContext.Provider value={market}>{children}</MarketContext.Provider>;
}

export function useMarket() { return useContext(MarketContext); }
export function useIsUSMarket() { return useMarket() === "us"; }
export function useIsAEMarket() { return useMarket() === "ae"; }
export function useIsInternationalMarket() { return useMarket() !== "ug"; }
