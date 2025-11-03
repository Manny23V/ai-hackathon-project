import { useState } from "react";

export default function BuyStocksPage() {
    const [stock, setStock] = useState("");
    const [quantity, setQuantity] = useState(0);

    const handleBuy = () => {
        alert(`Bought ${quantity} shares of ${stock}!`);
        setStock("");
        setQuantity(0);
    };

    return (
        <section className="text-white max-w-3xl mx-auto p-6 space-y-6">
            {/* Header */}
            <header className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-semibold drop-shadow-sm">Buy Stocks</h1>
                <p className="text-gray-400">Invest smartly</p>
            </header>

            {/* Stock form */}
            <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-green-900 p-6 rounded-2xl shadow-lg shadow-green-900/20 hover:shadow-green-700/30 transition-all duration-300 space-y-4">
                <div>
                    <label className="block text-gray-300 font-medium mb-1">Stock Symbol</label>
                    <input
                        type="text"
                        value={stock}
                        onChange={(e) => setStock(e.target.value.toUpperCase())}
                        placeholder="e.g. AAPL"
                        className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-green-500/60 transition-all duration-200"
                    />
                </div>

                <div>
                    <label className="block text-gray-300 font-medium mb-1">Quantity</label>
                    <input
                        type="number"
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                        placeholder="0"
                        className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-green-500/60 transition-all duration-200"
                    />
                </div>

                <button
                    onClick={handleBuy}
                    className="w-full bg-gradient-to-r from-green-700 to-green-500 hover:from-green-600 hover:to-green-400 px-4 py-2 rounded-md text-sm font-medium shadow-md transition-all duration-200"
                >
                    Buy Stock
                </button>
            </div>

            {/* Info / Tips section */}
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 shadow-inner text-gray-400 text-sm">
                <p>Tip: Always research the stock before buying. Prices are subject to market fluctuations.</p>
            </div>
        </section>
    );
}
