import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

interface ChartPoint {
  time: string;
  price: number;
}

interface Props {
  data: ChartPoint[];
}

export default function PriceChart({ data }: Props) {
  return (  
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="price" stroke="#4ade80" />
      </LineChart>
    </ResponsiveContainer>
  );
}
