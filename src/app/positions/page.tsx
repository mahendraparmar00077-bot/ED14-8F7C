import { FolderOpen } from "lucide-react";

export default function PositionsPage() {
  return (
    <div className="flex flex-col">
      <header className="flex items-center justify-between p-4">
        <h1 className="text-2xl font-bold">Positions</h1>
      </header>
      <div className="flex flex-col items-center justify-center gap-4 p-16 text-center text-muted-foreground">
        <FolderOpen className="h-16 w-16" />
        <p className="text-lg">You have no positions.</p>
      </div>
    </div>
  );
}
