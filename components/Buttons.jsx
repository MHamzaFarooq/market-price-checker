import React from "react";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { ArrowDownToLine } from "lucide-react";
import { Copy } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useContext } from "react";
import InputContext from "./Context";
import { Label } from "@radix-ui/react-label";

export default function Buttons() {
  const { dispatch } = useContext(InputContext);
  return (
    <div className="flex justify-between">
      <div className="flex gap-3">
        <Button
          className="mt-4"
          size="lg"
          onClick={() => dispatch({ type: "getRetailData", payload: true })}
        >
          <Search size={20} />
          Get Retail Comps
        </Button>
        <Button variant="outline" disabled className="mt-4" size="lg">
          <ArrowDownToLine size={20} />
          Export CSV
        </Button>
      </div>
      <div className="flex items-center gap-3">
        <Label htmlFor="margin" className="font-medium text-sm mt-4">
          Target Margin
        </Label>
        <Select id="margin" defaultValue="10">
          <SelectTrigger className="w-[180px] mt-4">
            <SelectValue placeholder="10%" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="5">5%</SelectItem>
            <SelectItem value="7.5">7.5%</SelectItem>
            <SelectItem value="10">10%</SelectItem>
            <SelectItem value="12.5">12.5%</SelectItem>
            <SelectItem value="15">15%</SelectItem>
            <SelectItem value="20">20%</SelectItem>
          </SelectContent>
        </Select>
        <Button disabled variant="secondary" className="mt-4" size="lg">
          <Copy size={20} />
          Copy Offer
        </Button>
      </div>
    </div>
  );
}
