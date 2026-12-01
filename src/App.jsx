import { DollarSign, ShoppingBag, Users, TrendingUp } from "lucide-react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import SummaryCard from "./components/SummaryCard";
import TransactionTable from "./components/TransactionTable";
import { transactions } from "./data/transactions";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Sidebar />
      <div className="app__main">
        <Header title="Dashboard" />
        <main className="app__content">
          <div className="app__cards">
            <SummaryCard title="Total Sales" value="₹1,24,500" icon={<DollarSign size={24} />} />
            <SummaryCard title="Orders" value="384" icon={<ShoppingBag size={24} />} />
            <SummaryCard title="Customers" value="1,208" icon={<Users size={24} />} />
            <SummaryCard title="Growth" value="+12.5%" icon={<TrendingUp size={24} />} />
          </div>
          <TransactionTable data={transactions} />
        </main>
      </div>
    </div>
  );
}

export default App;