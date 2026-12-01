import { LayoutDashboard, ShoppingCart, Package, Users, Settings } from "lucide-react";
import "./Sidebar.css";

const links = [
  { label: "Dashboard", icon: <LayoutDashboard size={20} />, active: true },
  { label: "Orders", icon: <ShoppingCart size={20} /> },
  { label: "Products", icon: <Package size={20} /> },
  { label: "Customers", icon: <Users size={20} /> },
  { label: "Settings", icon: <Settings size={20} /> },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">Growth Store</div>
      <nav className="sidebar__nav">
        {links.map((l) => (
          <a
            key={l.label}
            href="#"
            className={`sidebar__link ${l.active ? "sidebar__link--active" : ""}`}
          >
            {l.icon}
            <span className="sidebar__label">{l.label}</span>
          </a>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;