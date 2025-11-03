export default function HoldingsSection({portfolio}){
    return (
        <section className="text-white 
            bg-gradient-to-br from-slate-900 via-slate-800 to-green-900/40 
            border border-slate-700/40 
            backdrop-blur-sm 
            shadow-md shadow-slate-900/40 
            p-6 rounded-2xl transition-all duration-300 hover:shadow-green-800/30" >
            <p className="font-medium text-xl mb-2">Holdings</p>
            {/* Table showing all user holdings */}
            <table className="w-full">
                <tbody>
                    <tr className="text-gray-400 h-12">
                        <td>Symbol</td>
                        <td>Qty</td>
                        <td>Avg Price</td>
                        <td>Market Price</td>
                    </tr>
                    {portfolio.map((holding) => {
                        return (
                            <tr className="" key={holding.symbol}>
                                <td>{holding.symbol}</td>
                                <td>{holding.quantity}</td>
                                <td>${holding.avg_price}</td>
                                {/* TODO: fetch real prices for each symbol */}
                                <td className="text-green-500">$422.00</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </section>
    );
}