"use client";

import React, { createContext, useContext, useState, ReactNode, useCallback } from "react";

export type Order = {
  type: "BUY" | "SELL";
  name: string;
  status: string;
  exchange: string;
  quantity: number;
  price: number;
};

export type Position = {
  type: "BUY" | "SELL";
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
  updateLtp: (positionName: string, ltp: number) => void;
};

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [executedOrders, setExecutedOrders] = useState<Order[]>([]);
  const [positions, setPositions] = useState<Position[]>([]);

  const addOrder = useCallback((order: Order) => {
    setExecutedOrders((prevOrders) => [order, ...prevOrders]);
  }, []);

  const addPosition = useCallback((newPosition: Position) => {
    setPositions((prevPositions) => {
      const existingPositionIndex = prevPositions.findIndex(
        (p) => p.name === newPosition.name && p.type === newPosition.type
      );

      if (existingPositionIndex !== -1) {
        // Update existing position
        const updatedPositions = [...prevPositions];
        const existingPosition = updatedPositions[existingPositionIndex];
        
        const totalQuantity = existingPosition.quantity + newPosition.quantity;
        const totalInvestedValue = (existingPosition.invested * existingPosition.quantity) + (newPosition.invested * newPosition.quantity);
        const newAveragePrice = totalInvestedValue / totalQuantity;
        
        existingPosition.quantity = totalQuantity;
        existingPosition.invested = newAveragePrice;
        existingPosition.ltp = newPosition.ltp;
        
        if (existingPosition.type === "BUY") {
            existingPosition.pnl = (newPosition.ltp - newAveragePrice) * totalQuantity;
        } else { // SELL
            existingPosition.pnl = (newAveragePrice - newPosition.ltp) * totalQuantity;
        }

        return updatedPositions;
      } else {
        // Add new position
        return [newPosition, ...prevPositions];
      }
    });
  }, []);

  const removePosition = useCallback((positionName: string) => {
    setPositions((prevPositions) =>
      prevPositions.filter((p) => p.name !== positionName)
    );
  }, []);
  
  const updateLtp = useCallback((positionName: string, ltp: number) => {
    setPositions((prevPositions) => {
        return prevPositions.map(pos => {
            if (pos.name === positionName) {
                const newPnl = pos.type === 'BUY'
                    ? (ltp - pos.invested) * pos.quantity
                    : (pos.invested - ltp) * pos.quantity;
                return { ...pos, ltp, pnl: newPnl };
            }
            return pos;
        });
    });
}, []);


  return (
    <AppContext.Provider value={{ executedOrders, positions, addOrder, addPosition, removePosition, updateLtp }}>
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
