// import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

interface ChartPoint {
  time: string;
  volume: number;
}

interface Props {
  data: ChartPoint[];
}

export default function VolumeChart({ data }: Props) {
  return (
    <ResponsiveContainer width="100%" height={150}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="volume" fill="#f87171" />
      </BarChart>
    </ResponsiveContainer>
  );
}
