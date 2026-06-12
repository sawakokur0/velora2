import {
    LayoutDashboard,
    ArrowLeftRight,
    Wallet,
    Settings,
  } from "lucide-react";
  
  import { NavLink } from "react-router-dom";
  import { LogOut } from "lucide-react";
  
  export default function Sidebar() {
    const menu = [
      {
        icon: <LayoutDashboard size={20} />,
        title: "Overview",
        path: "/dashboard",
      },
      {
        icon: <ArrowLeftRight size={20} />,
        title: "Transactions",
        path: "/dashboard/transactions",
      },
      {
        icon: <Wallet size={20} />,
        title: "Wallets",
        path: "/dashboard/wallets",
      },
      {
        icon: <Settings size={20} />,
        title: "Settings",
        path: "/dashboard/settings",
      },
    ];
  
    return (
      <aside
        className="
          w-64
          min-h-screen
          bg-white
          dark:bg-slate-900
          border-r
          border-slate-200
          dark:border-slate-800
          p-6
        "
      >
        <h1
          className="
            text-3xl
            font-bold
            mb-10
            bg-gradient-to-r
            from-violet-500
            to-cyan-400
            bg-clip-text
            text-transparent
          "
        >
          Velora
        </h1>
  
        <nav className="space-y-2">
          {menu.map((item) => (
            <NavLink
              key={item.title}
              to={item.path}
              end={item.path === "/dashboard"}
              className={({ isActive }) =>
                `
                w-full
                flex
                items-center
                gap-3
                px-4
                py-3
                rounded-xl
                transition-all
                ${
                  isActive
                    ? "bg-cyan-500 text-black font-semibold shadow-lg"
                    : "hover:bg-slate-100 dark:hover:bg-slate-800"
                }
              `
              }
            >
              {item.icon}
              {item.title}
            </NavLink>
          ))}
        </nav>
      </aside>
    );
  }