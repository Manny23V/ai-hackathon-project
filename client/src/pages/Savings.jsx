import Chart from "../components/Chart";

export default function Savings() {
  const recentTransactions = [
    { type: "Deposit", amount: 150.0, date: "2025-10-23" },
    { type: "Withdrawal", amount: 50.0, date: "2025-10-22" },
    { type: "Deposit", amount: 100.0, date: "2025-10-20" },
  ];

  const chartData = [
    {
      id: "Savings",
      data: [
        { x: "Oct 20", y: 100 },
        { x: "Oct 22", y: 150 },
        { x: "Oct 23", y: 239.6 },
      ],
    },
  ];


  return (
    <div className="text-white px-6 py-6">

      {/* Header */}
      <div className="mb-6 p-6 bg-gradient-to-r from-green-900 to-slate-900 shadow-md">
        <p className="text-2xl font-bold mb-2">Savings</p>
        <p className="text-slate-300 text-sm">
          Track your savings, deposits, and withdrawals over time.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-800 p-5 shadow-lg">
          <p className="text-sm text-gray-400">Total Savings</p>
          <p className="text-green-400 text-3xl font-bold">$239.60</p>
        </div>
        <div className="bg-slate-800 p-5 shadow-lg">
          <p className="text-sm text-gray-400">Interest Earned</p>
          <p className="text-green-400 text-3xl font-bold">$12.34</p>
        </div>
        <div className="bg-slate-800 p-5 shadow-lg">
          <p className="text-sm text-gray-400">Available Today</p>
          <p className="text-green-400 text-3xl font-bold">$239.60</p>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-slate-900/60 rounded-xl p-4 border border-slate-800/80 shadow-inner mb-6">
        <Chart data={chartData} />
      </div>

      {/* Actions */}
      <div className="flex gap-4 mb-6">
        <button className="flex-1 bg-gradient-to-r from-green-700 to-green-500 hover:from-green-600 hover:to-green-400 p-3 text-white font-medium transition-all duration-200 shadow-md rounded-md">
          Deposit
        </button>
        <button className="flex-1 bg-gradient-to-r from-slate-700 to-slate-600 hover:from-slate-600 hover:to-slate-500 p-3 text-white font-medium transition-all duration-200 shadow-md rounded-md">
          Withdraw
        </button>
      </div>

      {/* Recent Transactions */}
      <div>
        <p className="text-xl font-bold mb-3">Recent Transactions</p>
        <ul className="flex flex-col gap-3">
          {recentTransactions.map((tx, idx) => (
            <li
              key={idx}
              className={`flex justify-between items-center p-4 bg-slate-800 shadow-lg ${
                tx.type === "Deposit" ? "border-l-4 border-green-400" : "border-l-4 border-red-400"
              }`}
            >
              <div>
                <p className="font-medium">{tx.type}</p>
                <p className="text-gray-400 text-sm">{tx.date}</p>
              </div>
              <p className={`${tx.type === "Deposit" ? "text-green-400" : "text-red-400"} font-bold`}>
                ${tx.amount.toFixed(2)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
