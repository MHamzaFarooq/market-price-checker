import React from "react";
import TableHeader from "./TableHeader";
import TableData from "./TableData";
import { useContext } from "react";
import InputContext from "./Context";

export default function Stats({ className = "" }) {
  const {
    state: { getRetailData },
  } = useContext(InputContext);

  return (
    <>
      {getRetailData ? (
        <div
          className={`p-6 h-95 flex flex-1 flex-col gap-4 border border-gray-200 rounded-lg ${className}`}
        >
          <TableHeader
            heading="Summary"
            subheading="Based on current filters"
          />
          <div className="grid grid-cols-2 gap-3 text-sm">
            <TableData heading="Count" value={12} />
            <TableData heading="Median Price" value="US$30,000.00" />
            <TableData heading="Average Price" value="US$32,083.00" />
            <TableData
              heading="Price Range"
              value="US$5,000.00 – US$60,000.00"
            />
            <TableData heading="Median Miles" value="42,000" />
            <TableData heading="Suggested Offer" value="US$27,500.00" />
          </div>
        </div>
      ) : (
        <div
          className={`p-6 h-95 flex flex-1 flex-col gap-4 border justify-center items-center border-gray-200 rounded-lg ${className}`}
        >
          {/* <TableHeader heading="Summary" subheading="Based on live data" /> */}
          <p>No data to display</p>
        </div>
      )}
    </>
  );
}
