'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useFirestore, updateDocumentNonBlocking } from "@/firebase";
import { doc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

interface ManageBalanceDialogProps {
  userId: string;
  currentBalance: number;
}

export function ManageBalanceDialog({ userId, currentBalance }: ManageBalanceDialogProps) {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [newBalance, setNewBalance] = useState(currentBalance);
  const [isOpen, setIsOpen] = useState(false);

  const handleSave = () => {
    if (isNaN(newBalance) || newBalance < 0) {
      toast({
        variant: "destructive",
        title: "Invalid Balance",
        description: "Please enter a valid, non-negative number.",
      });
      return;
    }

    const userDocRef = doc(firestore, "users", userId);
    updateDocumentNonBlocking(userDocRef, { balance: newBalance });

    toast({
      title: "Balance Updated",
      description: `User's balance has been set to ${newBalance.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}.`,
    });
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">Manage Balance</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Manage Balance</DialogTitle>
          <DialogDescription>
            Update the user's account balance. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="balance" className="text-right">
              Balance (INR)
            </Label>
            <Input
              id="balance"
              type="number"
              value={newBalance}
              onChange={(e) => setNewBalance(Number(e.target.value))}
              className="col-span-3"
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={handleSave}>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
