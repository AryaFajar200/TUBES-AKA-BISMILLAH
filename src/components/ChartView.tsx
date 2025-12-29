import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface ChartData {
  n: string;
  iterative: number;
  recursive: number;
}

interface ChartViewProps {
  data: ChartData[];
}

const ChartView: React.FC<ChartViewProps> = ({ data }) => {
  if (data.length === 0) return null;

  return (
    <div className="w-full mt-8 pt-6 border-t border-slate-200">
      <h3 className="text-sm font-bold text-slate-700 mb-6 flex items-center gap-2">
        📊 Visualisasi Skalabilitas (Time vs Input)
      </h3>

      <div className="h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="n"
              stroke="#64748b"
              fontSize={12}
              tickFormatter={(val) => `N=${val}`}
            />
            <YAxis
              stroke="#64748b"
              fontSize={12}
              tickFormatter={(val) => `${val.toFixed(2)}ms`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1e293b",
                border: "none",
                borderRadius: "8px",
                color: "#fff",
              }}
              itemStyle={{ color: "#cbd5e1" }}
            />
            <Legend verticalAlign="top" height={36} iconType="circle" />
            <Line
              type="monotone"
              dataKey="iterative"
              name="C++ Iteratif"
              stroke="#10b981"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="recursive"
              name="C++ Rekursif"
              stroke="#3b82f6"
              strokeWidth={3}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ChartView;
