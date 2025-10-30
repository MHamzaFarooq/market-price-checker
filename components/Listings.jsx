import React from "react";
import { DataTable } from "./DataTable";
import TableHeader from "./TableHeader";

const columns = [
  { header: "Make", accessorKey: "make" },
  { header: "Model", accessorKey: "model" },
  { header: "Price", accessorKey: "price" },
];

const data = [
  { make: "Toyota", model: "Camry", price: "$27,000" },
  { make: "Honda", model: "Civic", price: "$25,000" },
  { make: "Ford", model: "Fusion", price: "$26,000" },
];
export default function Listings() {
  return (
    <div className="p-6 h-96 flex flex-1 flex-col gap-4 border border-gray-200 rounded-lg">
      <TableHeader heading="Listings" subheading="Subheading" />
      <DataTable columns={columns} data={data} />
    </div>
  );
}
