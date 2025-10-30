import React from "react";
import { Slider } from "@/components/ui/slider";
import { useContext } from "react";
import InputContext from "./Context";
import { Label } from "@/components/ui/label";

export default function Sliders() {
  const { state, dispatch } = useContext(InputContext);
  return (
    <>
      <div className="flex gap-4 w-full">
        <div className="flex-2">
          <Label htmlFor="radius" className="text-sm text-gray-700 mb-4">
            Radius (mi) : {state.radius} miles
          </Label>
          <Slider
            max={500}
            value={[state.radius]}
            min={10}
            step={10}
            id="radius"
            onValueChange={(value) =>
              dispatch({ type: "SET_RADIUS", payload: value })
            }
          />
        </div>

        <div className="flex-1">
          <Label htmlFor="dom" className="text-sm text-gray-700 mb-4">
            Max DOM: {state.maxDom} days
          </Label>
          <Slider
            value={[state.maxDom]}
            max={365}
            min={0}
            step={5}
            id="dom"
            onValueChange={(value) =>
              dispatch({ type: "SET_MAX_DOM", payload: value })
            }
          />
        </div>

        <div className="flex-1">
          <Label htmlFor="miles" className="text-sm text-gray-700 mb-4">
            Max Miles: {state.maxMiles}
          </Label>
          <Slider
            defaultValue={[33]}
            max={250000}
            value={[state.maxMiles]}
            min={20}
            step={1}
            id="miles"
            onValueChange={(value) =>
              dispatch({ type: "SET_MAX_MILES", payload: value })
            }
          />
        </div>
      </div>
    </>
  );
}
