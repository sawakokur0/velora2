import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Dashboard from "./dashboard/Dashboard";

export default function App() {
  return (
    <div
      className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white transition-colors duration-300"
    >
      <Navbar />
      <Hero />
      <Dashboard />
    </div>
  );
}