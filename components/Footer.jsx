import React from "react";
import TableHeader from "./TableHeader";
import TableData from "./TableData";

export default function Footer() {
  return (
    <div
      className={`p-6 mt-6 flex flex-1 flex-col gap-4 border border-gray-200 rounded-lg`}
    >
      <TableHeader
        heading="Integration Notes"
        subheading="Hook up your endpoints in minutes."
      />
      <p>
        Set your API key at VITE_MARKETCHECK_KEY (or hardcode API_KEY above for
        quick tests).
        <br /> Update API_BASE and runRetailComps() to match your contracted
        endpoints and response shape. This UI normalizes common fields.
        <br /> VIN decode flow: call
        https://marketcheck-prod.apigee.net/v2/vin/YOURVIN?api_key=... or the
        docs-recommended VIN decode endpoint, then prefill YMM/trim. <br />
        logic: if you have a wholesale comps endpoint, add a new tab and fetch
        similarly; the stats/offer helper will work out of the box.
        <br /> Offer helper: "Target Margin" slider computes median price × (1 −
        margin%). Adjust the formula to include your pack/fees.
      </p>
    </div>
  );
}
