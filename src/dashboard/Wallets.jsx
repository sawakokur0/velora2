import {
    Wallet,
    ArrowDownLeft,
    ArrowUpRight,
    Send,
  } from "lucide-react";
  
  export default function Wallets() {
    const wallets = [
      {
        currency: "USD",
        balance: "$12,430.00",
        color: "from-cyan-500 to-blue-500",
      },
      {
        currency: "EUR",
        balance: "€8,240.00",
        color: "from-violet-500 to-purple-500",
      },
      {
        currency: "GBP",
        balance: "£4,120.00",
        color: "from-emerald-500 to-green-500",
      },
    ];
  
    return (
      <div>
        <div className="mb-8">
          <h1 className="text-4xl font-bold">
            Wallets
          </h1>
  
          <p className="text-slate-500 mt-2">
            Manage your multi-currency balances
          </p>
        </div>
  
        <div className="grid lg:grid-cols-3 gap-6">
          {wallets.map((wallet) => (
            <div
              key={wallet.currency}
              className={`
                bg-gradient-to-br
                ${wallet.color}
                rounded-3xl
                p-6
                text-white
                shadow-xl
              `}
            >
              <div className="flex justify-between items-center">
                <Wallet size={26} />
  
                <span className="text-lg font-semibold">
                  {wallet.currency}
                </span>
              </div>
  
              <h2 className="text-4xl font-bold mt-10">
                {wallet.balance}
              </h2>
  
              <p className="mt-2 text-white/80">
                Available Balance
              </p>
            </div>
          ))}
        </div>
  
        <div
          className="
            mt-8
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
            Quick Actions
          </h2>
  
          <div className="grid md:grid-cols-3 gap-4">
            <button
              className="
                flex
                items-center
                justify-center
                gap-2
                p-4
                rounded-2xl
                bg-cyan-500
                hover:bg-cyan-400
                text-black
                font-semibold
                transition
              "
            >
              <ArrowDownLeft size={20} />
              Deposit
            </button>
  
            <button
              className="
                flex
                items-center
                justify-center
                gap-2
                p-4
                rounded-2xl
                bg-slate-200
                dark:bg-slate-800
                hover:opacity-90
                transition
              "
            >
              <ArrowUpRight size={20} />
              Withdraw
            </button>
  
            <button
              className="
                flex
                items-center
                justify-center
                gap-2
                p-4
                rounded-2xl
                bg-slate-200
                dark:bg-slate-800
                hover:opacity-90
                transition
              "
            >
              <Send size={20} />
              Transfer
            </button>
          </div>
        </div>
  
        <div
          className="
            mt-8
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
            Currency Overview
          </h2>
  
          <div className="space-y-4">
            <div className="flex justify-between">
              <span>USD Wallet</span>
              <span className="font-semibold">
                $12,430.00
              </span>
            </div>
  
            <div className="flex justify-between">
              <span>EUR Wallet</span>
              <span className="font-semibold">
                €8,240.00
              </span>
            </div>
  
            <div className="flex justify-between">
              <span>GBP Wallet</span>
              <span className="font-semibold">
                £4,120.00
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }