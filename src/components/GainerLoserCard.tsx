// import React from "react";

interface Props {
  coin: any;
  type: "gainer" | "loser";
}

export default function GainerLoserCard({ coin, type }: Props) {
  if (!coin) return <p className="text-gray-400">Loading...</p>;

  const color = type === "gainer" ? "text-green-400" : "text-red-400";

  return (
    <div className="bg-gray-700 p-4 rounded text-white">
      <p className="font-semibold">
        {coin.name} ({coin.symbol.toUpperCase()})
      </p>
      <p>Price: ${coin.current_price.toLocaleString()}</p>
      <p className={`${color} font-bold`}>
        {coin.price_change_percentage_24h.toFixed(2)}%
      </p>
    </div>
  );
}
