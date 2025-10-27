"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

export type Order = {
  type: "BUY" | "SELL";
  name: string;
  status: string;
  exchange: string;
  quantity: number;
  price: number;
};

export type Position = {
  quantity: number;
  name: string;
  pnl: number;
  ltp: number;
  invested: number;
};

export type WatchlistItemData = {
  name: string;
  expiry: string;
  price: number;
  change: number;
  changePercent: number;
  isPositive: boolean;
  initialPrice: number;
  exchange: string;
};


type AppState = {
  executedOrders: Order[];
  positions: Position[];
  addOrder: (order: Order) => void;
  addPosition: (position: Position) => void;
  removePosition: (positionName: string) => void;
};

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [executedOrders, setExecutedOrders] = useState<Order[]>([]);
  const [positions, setPositions] = useState<Position[]>([]);

  const addOrder = (order: Order) => {
    setExecutedOrders((prevOrders) => [order, ...prevOrders]);
  };

  const addPosition = (newPosition: Position) => {
    setPositions((prevPositions) => {
      const existingPositionIndex = prevPositions.findIndex(
        (p) => p.name === newPosition.name
      );

      if (existingPositionIndex !== -1) {
        // Update existing position
        const updatedPositions = [...prevPositions];
        const existingPosition = updatedPositions[existingPositionIndex];
        
        const totalQuantity = existingPosition.quantity + newPosition.quantity;
        const totalInvested = existingPosition.invested * existingPosition.quantity + newPosition.invested * newPosition.quantity;
        
        existingPosition.quantity = totalQuantity;
        existingPosition.invested = totalInvested / totalQuantity;
        existingPosition.ltp = newPosition.ltp;
        existingPosition.pnl = (newPosition.ltp - existingPosition.invested) * totalQuantity;

        return updatedPositions;
      } else {
        // Add new position
        return [newPosition, ...prevPositions];
      }
    });
  };

  const removePosition = (positionName: string) => {
    setPositions((prevPositions) =>
      prevPositions.filter((p) => p.name !== positionName)
    );
  };

  return (
    <AppContext.Provider value={{ executedOrders, positions, addOrder, addPosition, removePosition }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppState must be used within an AppProvider");
  }
  return context;
};
