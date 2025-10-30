import React from "react";

export default function TableHeader({ heading, subheading }) {
  return (
    <div>
      <h1 className="text-medium font-medium">{heading}</h1>
      <p className="text-[#64748B] mt-1.5">{subheading}</p>
    </div>
  );
}
