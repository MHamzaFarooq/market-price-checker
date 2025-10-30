import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChartColumn, Target } from "lucide-react";
import Stats from "./Stats";
import Listings from "./Listings";
import Chart from "./Chart";

export default function Tab() {
  return (
    <Tabs defaultValue="stats" className="w-full gap-6">
      <TabsList className="w-full">
        <TabsTrigger value="stats">
          <ChartColumn size={20} />
          Comps & Stats
        </TabsTrigger>
        <TabsTrigger value="listings">
          <Target size={20} />
          Listings Table
        </TabsTrigger>
      </TabsList>
      <TabsContent className="flex gap-6 w-full" value="stats">
        <Stats className="flex-1" />
        <Chart className="flex-2" />
      </TabsContent>

      <TabsContent value="listings">
        <Listings />
      </TabsContent>
    </Tabs>
  );
}
