'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, ChevronDown, CalendarIcon } from "lucide-react";
import Link from "next/link";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export default function ReportsPage() {
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();

  return (
    <div className="flex flex-col">
      <header className="flex items-center justify-between p-4 sticky top-0 z-10 border-b bg-background">
        <div className="flex items-center gap-2">
            <Link href="/profile" passHref>
                <Button variant="ghost" size="icon" className="shrink-0">
                    <ArrowLeft />
                </Button>
            </Link>
            <h1 className="text-xl font-bold">Reports</h1>
        </div>
        <ChevronDown className="h-6 w-6" />
      </header>

      <main className="flex-1 p-4">
        <Card>
          <CardContent className="p-4 space-y-6">
            <div className="space-y-2">
                <Label htmlFor="start-date">Start Date</Label>
                <Popover>
                    <PopoverTrigger asChild>
                        <Button
                        id="start-date"
                        variant={"outline"}
                        className={cn(
                            "w-full justify-start text-left font-normal",
                            !startDate && "text-muted-foreground"
                        )}
                        >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {startDate ? format(startDate, "PPP") : <span>Pick a date</span>}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                        <Calendar
                        mode="single"
                        selected={startDate}
                        onSelect={setStartDate}
                        initialFocus
                        />
                    </PopoverContent>
                </Popover>
            </div>
            
            <div className="space-y-2">
                 <Label htmlFor="end-date">End Date</Label>
                 <Popover>
                    <PopoverTrigger asChild>
                        <Button
                        id="end-date"
                        variant={"outline"}
                        className={cn(
                            "w-full justify-start text-left font-normal",
                            !endDate && "text-muted-foreground"
                        )}
                        >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {endDate ? format(endDate, "PPP") : <span>Pick a date</span>}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                        <Calendar
                        mode="single"
                        selected={endDate}
                        onSelect={setEndDate}
                        initialFocus
                        />
                    </PopoverContent>
                </Popover>
            </div>

            <div className="space-y-2">
                <Label>Select Week</Label>
                <Select>
                    <SelectTrigger>
                        <SelectValue placeholder="Select Week" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="current">Current Week</SelectItem>
                        <SelectItem value="last">Last Week</SelectItem>
                        <SelectItem value="month">Current Month</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <Button className="w-full">Submit</Button>

          </CardContent>
        </Card>
      </main>
    </div>
  );
}
