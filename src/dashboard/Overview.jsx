import AnalyticsChart from "./AnalyticsChart";
import RecentTransactions from "./RecentTransactions";

export default function Overview() {
  const cards = [
    {
      title: "Total Balance",
      value: "$124,530",
    },
    {
      title: "Monthly Volume",
      value: "$48,920",
    },
    {
      title: "Transfers",
      value: "1,254",
    },
  ];

  return (
    <>
      <h1 className="text-4xl font-bold mb-8">
        Dashboard Overview
      </h1>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {cards.map((card) => (
          <div
            key={card.title}
            className="
            bg-white
            dark:bg-slate-900
            border
            border-slate-200
            dark:border-slate-800
            rounded-3xl
            p-6
          "
          >
            <p className="text-slate-500">
              {card.title}
            </p>

            <h2 className="text-3xl font-bold mt-3">
              {card.value}
            </h2>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AnalyticsChart />
        </div>

        <RecentTransactions />
      </div>
    </>
  );
}