import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    Tooltip,
  } from "recharts";
  
  const data = [
    { month: "Jan", volume: 12000 },
    { month: "Feb", volume: 18000 },
    { month: "Mar", volume: 25000 },
    { month: "Apr", volume: 33000 },
    { month: "May", volume: 47000 },
    { month: "Jun", volume: 62000 },
  ];
  
  export default function HeroChart() {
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
        h-[420px]
      "
      >
        <div className="mb-6">
          <p className="text-slate-500">
            Monthly Transfer Volume
          </p>
  
          <h2 className="text-4xl font-bold">
            $62,000
          </h2>
  
          <span className="text-green-500 font-medium">
            +28.4%
          </span>
        </div>
  
        <ResponsiveContainer width="100%" height="75%">
          <AreaChart data={data}>
            <defs>
              <linearGradient
                id="volumeGradient"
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
              dataKey="volume"
              stroke="#06b6d4"
              strokeWidth={3}
              fill="url(#volumeGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    );
  }