import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import About from "../pages/About";
import Pricing from "../pages/Pricing";
import Transfer from "../pages/Transfer";

import Login from "../pages/Login";
import Signup from "../pages/Register";

import DashboardLayout from "../dashboard/DashboardLayout";
import Overview from "../dashboard/Overview";
import Transactions from "../dashboard/Transactions";
import Wallets from "../dashboard/Wallets";
import Settings from "../dashboard/Settings";

import ProtectedRoute from "../components/ProtectedRoute";

export default function Router() {
  return (
    <Routes>
      {/* Public */}

      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/transfer" element={<Transfer />} />

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Dashboard */}

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Overview />} />

        <Route
          path="transactions"
          element={<Transactions />}
        />

        <Route
          path="wallets"
          element={<Wallets />}
        />

        <Route
          path="settings"
          element={<Settings />}
        />
      </Route>
    </Routes>
  );
}