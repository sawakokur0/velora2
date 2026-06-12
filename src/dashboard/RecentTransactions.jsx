const transactions = [
    {
      id: 1,
      name: "John Smith",
      amount: "$1,240",
      status: "Completed",
    },
    {
      id: 2,
      name: "Emma Wilson",
      amount: "$820",
      status: "Pending",
    },
    {
      id: 3,
      name: "Michael Brown",
      amount: "$2,130",
      status: "Completed",
    },
    {
      id: 4,
      name: "Sarah Davis",
      amount: "$640",
      status: "Completed",
    },
  ];
  
  export default function RecentTransactions() {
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
      "
      >
        <h2 className="text-2xl font-bold mb-6">
          Recent Transactions
        </h2>
  
        <div className="space-y-4">
          {transactions.map((item) => (
            <div
              key={item.id}
              className="
              flex
              justify-between
              items-center
              border-b
              border-slate-200
              dark:border-slate-800
              pb-4
            "
            >
              <div>
                <h4 className="font-semibold">
                  {item.name}
                </h4>
  
                <p className="text-slate-500">
                  Transfer
                </p>
              </div>
  
              <div className="text-right">
                <h4 className="font-semibold">
                  {item.amount}
                </h4>
  
                <span
                  className={
                    item.status === "Completed"
                      ? "text-green-500"
                      : "text-yellow-500"
                  }
                >
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }