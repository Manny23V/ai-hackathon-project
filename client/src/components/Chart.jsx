import { ResponsiveLine } from "@nivo/line";
import { useState, useEffect } from "react";

export default function Chart({ data }) {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div style={{ height: 400 }}>
      <ResponsiveLine
        enableGridX={false}
        enableGridY={false}
        data={data} // use prop data
        margin={{ top: 20, right: 30, bottom: 40, left: 50 }}
        xScale={{ type: "point" }}
        yScale={{ type: "linear", min: "auto", max: "auto" }}
        axisBottom={{
          legend: "Month",
          legendOffset: 36,
          tickRotation: isMobile ? -45 : 0,
        }}
        axisLeft={{ legend: "Value", legendOffset: -40 }}
        colors={["#22c55e"]}
        theme={{
          textColor: "#fff",
          axis: {
            ticks: { text: { fill: "#fff" } },
            legend: { text: { fill: "#fff" } },
          },
        }}
        useMesh={true}
        curve="monotoneX"
        enableArea={true}
        tooltip={({ point }) => (
          <div className="bg-slate-800 text-white p-2 rounded shadow-lg">
            <strong>{point.data.x}</strong>: ${point.data.y.toLocaleString()}
          </div>
        )}
      />
    </div>
  );
}
