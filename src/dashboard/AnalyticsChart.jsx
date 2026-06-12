import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    Tooltip,
  } from "recharts";
  
  const data = [
    { month: "Jan", value: 12000 },
    { month: "Feb", value: 18000 },
    { month: "Mar", value: 26000 },
    { month: "Apr", value: 34000 },
    { month: "May", value: 45000 },
    { month: "Jun", value: 62000 },
  ];
  
  export default function AnalyticsChart() {
    return (
      <div
        className="
        bg-white
        dark:bg-slate-900
        border
        border-slate-200
        dark:border-slate-800
        rounded-3xl
        p-6
        h-[400px]
      "
      >
        <div className="mb-6">
          <h2 className="text-2xl font-bold">
            Revenue Analytics
          </h2>
  
          <p className="text-slate-500">
            Transfer volume growth
          </p>
        </div>
  
        <ResponsiveContainer width="100%" height="85%">
          <AreaChart data={data}>
            <defs>
              <linearGradient
                id="analyticsGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#06b6d4"
                  stopOpacity={0.7}
                />
  
                <stop
                  offset="100%"
                  stopColor="#06b6d4"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
  
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
            />
  
            <Tooltip />
  
            <Area
              type="monotone"
              dataKey="value"
              stroke="#06b6d4"
              strokeWidth={3}
              fill="url(#analyticsGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    );
  }