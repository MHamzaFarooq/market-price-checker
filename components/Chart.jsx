"use client";
import React from "react";
import { useContext } from "react";
import InputContext from "./Context";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import TableHeader from "./TableHeader";

const data = [
  { price: "$5k", count: 11 },
  { price: "$10k", count: 3 },
  { price: "$15k", count: 17 },
  { price: "$20k", count: 8 },
  { price: "$25k", count: 14 },
  { price: "$30k", count: 5 },
  { price: "$35k", count: 19 },
  { price: "$40k", count: 7 },
  { price: "$45k", count: 2 },
  { price: "$50k", count: 16 },
  { price: "$55k", count: 9 },
  { price: "$60k", count: 12 },
];

export default function PriceDistributionChart({ className = "" }) {
  const { state } = useContext(InputContext);
  const { getRetailData } = state;

  return getRetailData ? (
    <div className={`p-6 h-96 border rounded-lg ${className}`}>
      <TableHeader
        heading="Price Distribution"
        subheading="Histogram of listing prices"
      />
      <div className="h-64 w-full mt-6">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="price" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#000000" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  ) : (
    <div
      className={`p-6 h-96 border flex justify-center items-center rounded-lg ${className}`}
    >
      <p>No data available</p>
    </div>
  );
}
