import React from "react";

interface Props {
  value: string;
  onChange: (coin: string) => void;
}

const cryptocurrencies = ["bitcoin", "ethereum", "dogecoin", "ripple", "litecoin"];

export default function CryptoSelector({ value, onChange }: Props) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full p-2 rounded bg-gray-700 text-white"
    >
      {cryptocurrencies.map((coin) => (
        <option key={coin} value={coin}>
          {coin.charAt(0).toUpperCase() + coin.slice(1)}
        </option>
      ))}
    </select>
  );
}
