import React, { use, useContext } from "react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import InputContext from "./Context";

export default function Header() {
  const { state, dispatch } = useContext(InputContext);
  const { useDummyData } = state;

  return (
    <div id="main-container" className="flex justify-between items-center">
      <div id="left-container" className="flex flex-col">
        <h1 className="text-3xl font-medium tracking-tight">
          MarketCheck Price Checker
        </h1>
        <p className="text-sm mt-1 text-[#64748B]">
          VIN or YMM search • Retail comps • Price histogram • CSV export
        </p>
      </div>
      <div id="right-container" className="flex items-center gap-3">
        <Switch
          className="scale-125"
          checked={useDummyData}
          onCheckedChange={() =>
            dispatch({ type: "SET_DUMMYDATA", payload: !useDummyData })
          }
        />
        <p className="text-[14px] font-medium">Demo data</p>
        <Button className="ml-1" variant="ghost">
          {" "}
          <RefreshCw />{" "}
        </Button>
      </div>
    </div>
  );
}
