"use client";

import React, { createContext, useContext, useState, ReactNode, useCallback, useEffect } from "react";
import { useAuth, useFirestore, useUser, useCollection, useMemoFirebase } from "@/firebase";
import { collection, doc, serverTimestamp, getDoc } from "firebase/firestore";
import { addDocumentNonBlocking, deleteDocumentNonBlocking, setDocumentNonBlocking } from "@/firebase/non-blocking-updates";

export type Order = {
  id?: string;
  type: "BUY" | "SELL";
  name: string;
  status: string;
  exchange: string;
  quantity: number;
  price: number;
  createdAt?: any;
};

export type Position = {
  id?: string;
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
  const { user } = useUser();
  const firestore = useFirestore();

  const ordersRef = useMemoFirebase(() => user ? collection(firestore, "users", user.uid, "orders") : null, [user, firestore]);
  const { data: executedOrders = [] } = useCollection<Order>(ordersRef);

  const positionsRef = useMemoFirebase(() => user ? collection(firestore, "users", user.uid, "positions") : null, [user, firestore]);
  const { data: serverPositions = [] } = useCollection<Position>(positionsRef);

  const [positions, setPositions] = useState<Position[]>([]);

  useEffect(() => {
    if (serverPositions) {
      setPositions(serverPositions.map(p => ({...p, pnl: 0})));
    }
  }, [serverPositions]);


  const addOrder = useCallback((order: Order) => {
    if (!user) return;
    const orderWithTimestamp = { ...order, createdAt: serverTimestamp() };
    addDocumentNonBlocking(collection(firestore, "users", user.uid, "orders"), orderWithTimestamp);
  }, [user, firestore]);

  const addPosition = useCallback(async (newPosition: Position) => {
    if (!user) return;

    const positionDocRef = doc(firestore, "users", user.uid, "positions", newPosition.name);
    
    try {
        const docSnap = await getDoc(positionDocRef);

        if (docSnap.exists()) {
            const existingPosition = docSnap.data() as Position;
            const totalQuantity = existingPosition.quantity + newPosition.quantity;
            const totalInvestedValue = (existingPosition.invested * existingPosition.quantity) + (newPosition.invested * newPosition.quantity);
            const newAveragePrice = totalInvestedValue / totalQuantity;

            const updatedPosition: Partial<Position> = {
                quantity: totalQuantity,
                invested: newAveragePrice,
                ltp: newPosition.ltp,
            };
            setDocumentNonBlocking(positionDocRef, updatedPosition, { merge: true });

        } else {
            setDocumentNonBlocking(positionDocRef, newPosition, { merge: true });
        }
    } catch (error) {
        console.error("Error adding or updating position: ", error);
    }
}, [user, firestore]);


  const removePosition = useCallback((positionName: string) => {
    if (!user) return;
    const positionDocRef = doc(firestore, "users", user.uid, "positions", positionName);
    deleteDocumentNonBlocking(positionDocRef);
  }, [user, firestore]);
  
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
    <AppContext.Provider value={{ executedOrders: executedOrders || [], positions, addOrder, addPosition, removePosition, updateLtp }}>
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
