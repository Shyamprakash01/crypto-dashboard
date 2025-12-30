import React, { useEffect, useState } from "react";
import { getMarketChart, getTopGainer, getTopLoser } from "../api/coingecko";
import CryptoSelector from "../components/CryptoSelector";
import PriceChart from "../components/PriceChart";
import VolumeChart from "../components/VolumeChart";
import GainerLoserCard from "../components/GainerLoserCard";

type ChartPoint = { time: string; price: number; volume: number };

export default function Dashboard() {
  const [coin, setCoin] = useState<string>("bitcoin");
  const [days, setDays] = useState<number>(7); // default to 7D
  const [chartData, setChartData] = useState<ChartPoint[]>([]);
  const [gainer, setGainer] = useState<any>(null);
  const [loser, setLoser] = useState<any>(null);
  const [loadingChart, setLoadingChart] = useState(false);
  const [loadingGainerLoser, setLoadingGainerLoser] = useState(true);

  // Fetch chart data
  useEffect(() => {
    let cancelled = false;
    setLoadingChart(true);

    getMarketChart(coin, days)
      .then((res) => {
        if (cancelled) return;
        const prices = res.data.prices || [];
        const totals = res.data.total_volumes || [];
        const formatted: ChartPoint[] = prices.map((p: any, i: number) => ({
          time: new Date(p[0]).toLocaleDateString(),
          price: p[1],
          volume: totals[i]?.[1] || 0,
        }));
        setChartData(formatted);
      })
      .catch((err) => {
        console.error("Market chart error:", err);
        setChartData([]);
      })
      .finally(() => !cancelled && setLoadingChart(false));

    return () => {
      cancelled = true;
    };
  }, [coin, days]);

  // Fetch Top Gainer & Loser
  useEffect(() => {
    let cancelled = false;
    setLoadingGainerLoser(true);

    Promise.all([getTopGainer(), getTopLoser()])
      .then(([gainerRes, loserRes]) => {
        if (cancelled) return;
        setGainer(gainerRes.data[0]);
        setLoser(loserRes.data[0]);
      })
      .catch((err) => console.error("Top gainer/loser error:", err))
      .finally(() => !cancelled && setLoadingGainerLoser(false));

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 p-4 md:p-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-[360px_1fr] gap-6">
        {/* Sidebar */}
        <aside className="bg-gray-800 rounded-lg p-6 space-y-6">
          <h1 className="text-2xl font-bold text-white">Crypto Dashboard</h1>

          <div className="space-y-4">
            <CryptoSelector value={coin} onChange={setCoin} />
            <div className="flex gap-2">
              {[7, 14, 30].map((d) => (
                <button
                  key={d}
                  onClick={() => setDays(d)}
                  className={`px-4 py-2 rounded ${
                    days === d
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }`}
                >
                  {d}D
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white/5 p-4 rounded-lg">
            <p className="text-sm text-gray-300 mb-2 font-semibold">Top Gainer</p>
            {loadingGainerLoser ? (
              <p className="text-gray-400">Loading...</p>
            ) : (
              <GainerLoserCard coin={gainer} type="gainer" />
            )}
          </div>

          <div className="bg-white/5 p-4 rounded-lg">
            <p className="text-sm text-gray-300 mb-2 font-semibold">Top Loser</p>
            {loadingGainerLoser ? (
              <p className="text-gray-400">Loading...</p>
            ) : (
              <GainerLoserCard coin={loser} type="loser" />
            )}
          </div>
        </aside>

        {/* Main Content */}
        <main className="bg-gray-900 rounded-lg p-6">
          <div className="bg-gray-800 p-4 rounded-lg">
            {loadingChart ? (
              <div className="p-8 text-center text-gray-400">Loading chart...</div>
            ) : chartData.length > 0 ? (
              <>
                <h2 className="text-white font-semibold mb-2">Price Chart</h2>
                <PriceChart data={chartData} />
                <h2 className="text-white font-semibold mt-6 mb-2">Volume Chart</h2>
                <VolumeChart data={chartData} />
              </>
            ) : (
              <div className="p-8 text-center text-gray-500">No chart data available</div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
