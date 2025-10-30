import React from "react";

export default function TableData({ heading, value }) {
  return (
    <div>
      <h1 className="text-[#64748B]">{heading}</h1>
      <p className="font-medium font-sm">{value}</p>
    </div>
  );
}
