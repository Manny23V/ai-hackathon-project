import { useState } from "react";
import Chart from "./Chart";
import { Link } from "react-router";

export default function PortfolioCard({ userData }) {
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  // initial stocks
  const initialStocks = [
    { symbol: "AAPL", shares: 10, price: 150, history: [{ x: "Jan", y: 150 }, { x: "Feb", y: 150 }] },
    { symbol: "TSLA", shares: 5, price: 700, history: [{ x: "Jan", y: 700 }, { x: "Feb", y: 700 }] },
    { symbol: "GOOG", shares: 2, price: 2800, history: [{ x: "Jan", y: 2800 }, { x: "Feb", y: 2800 }] },
  ];

  const [stocks, setStocks] = useState(initialStocks);
  const [currentMonthIndex, setCurrentMonthIndex] = useState(2); // next month is March

  // calculate portfolio value
  const portfolioValue = stocks.reduce(
    (acc, stock) => acc + stock.shares * stock.price,
    0
  );

  // simulate market: add next month, remove leftmost if more than 12
  const simulateMarket = () => {
    const newStocks = stocks.map((stock) => {
      const newPrice = Math.max(1, Math.round(stock.price * (0.9 + Math.random() * 0.2)));
      
      // next month in cycle using modulo
      const month = months[currentMonthIndex % 12];
      
      // add new month to history
      const newHistory = [...stock.history, { x: month, y: newPrice }];

      // keep only last 12 months
      const trimmedHistory = newHistory.slice(-12);

      return { ...stock, price: newPrice, history: trimmedHistory };
    });

    setStocks(newStocks);
    setCurrentMonthIndex(currentMonthIndex + 1);
  };

  // chart data
  const chartData = stocks.map((stock) => ({
    id: stock.symbol,
    data: stock.history,
  }));

  return (
    <article className="text-white mx-auto rounded-2xl shadow-lg shadow-green-900/20 bg-gradient-to-br from-slate-900 via-slate-800 to-green-900 p-6 transition-all duration-300 hover:shadow-green-700/30">
      
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <p className="font-semibold text-2xl mb-2">Portfolio</p>
          <p className="text-green-400 text-5xl font-bold tracking-tight drop-shadow-sm">
            ${portfolioValue.toFixed(2)}
          </p>
          <p className="text-gray-400 text-sm mt-1">Today</p>
        </div>

        <div className="flex flex-col gap-2">
          <Link
            to="/buy"
            className="text-center bg-gradient-to-r from-green-700 to-green-500 hover:from-green-600 hover:to-green-400 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 shadow-md"
          >
            Buy Stocks
          </Link>
          <button
            onClick={simulateMarket}
            className="bg-gradient-to-r from-slate-700 to-slate-600 hover:from-slate-600 hover:to-slate-500 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 shadow-md"
          >
            Simulate Market
          </button>
        </div>
      </div>

      {/* Time range buttons */}
      <div className="flex gap-3 mb-5">
        {["1D", "1M", "1Y", "ALL"].map((label, idx) => (
          <button
            key={idx}
            className="bg-slate-800/70 hover:bg-slate-700 text-gray-300 font-medium px-5 py-1.5 rounded-lg transition-all duration-200 focus:ring-2 focus:ring-green-500/60"
          >
            {label}
          </button>
        ))}
      </div>

      {/* Chart section */}
      <div className="bg-slate-900/60 rounded-xl p-4 border border-slate-800/80 shadow-inner">
        <Chart data={chartData} />
      </div>
    </article>
  );
}
