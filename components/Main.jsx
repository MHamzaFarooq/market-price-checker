import { Settings2 } from "lucide-react";
import React from "react";
import InputField from "./InputField";
import Sliders from "./Sliders";
import Buttons from "./Buttons";

export default function Main() {
  return (
    <div
      id="main-container"
      className="p-6 mt-6 flex flex-col gap-4 border border-gray-200 rounded-lg "
    >
      <div id="title-container">
        <div id="heading" className="flex items-center gap-2">
          <Settings2 width="20px" height="20px" />
          <h1 className="text-2xl font-medium tracking-tight">Search</h1>
        </div>
        <div id="sub-heading" className="mt-1.5">
          <p className="text-sm text-[#64748B]">
            Enter a VIN for the most precise comps, or use Year/Make/Model. Zip
            & radius scope the search.
          </p>
        </div>
      </div>
      {/* row one */}
      <div id="input-container-one" className="flex gap-3 ">
        <InputField
          label="VIN (Optional)"
          name="vin"
          placeholder="e.g. 5YJSA1E26JF123456"
        />
        <InputField
          label="Year"
          name="year"
          placeholder="2021"
          type="number"
          maxWidth="86px"
        />
        <InputField
          label="Make"
          name="make"
          placeholder="Toyota"
          maxWidth="184px"
        />
        <InputField label="Model" name="model" placeholder="camry" />
        <InputField label="Trim" name="trim" placeholder="SE" />
      </div>
      {/*  row two */}
      <div id="input-container-two" className="flex gap-3 mt-2">
        <InputField
          label="Odometer (mi)"
          placeholder="52,300"
          type="number"
          name="odometer"
          maxWidth="184px"
        />
        <InputField
          label="Zip"
          name="zip"
          placeholder="02413"
          type="number"
          maxWidth="184px"
        />
        <Sliders />
      </div>
      <Buttons />
    </div>
  );
}
