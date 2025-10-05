import React from "react";
import "./Sidebar.scss";
import {
  LayoutDashboard,
  User,
  FolderKanban,
  BarChart2 as FileChart,
  Settings,
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  const menuItems = [
    { label: "Dashboard", icon: <LayoutDashboard size={20} /> },
    { label: "Profile", icon: <User size={20} /> },
    { label: "Projects", icon: <FolderKanban size={20} /> },
    { label: "Reports", icon: <FileChart size={20} /> },
    { label: "Settings", icon: <Settings size={20} /> },
  ];

  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      <nav>
        <ul>
          {menuItems.map((item) => (
            <li key={item.label}>
              <span className="icon">{item.icon}</span>
  {isOpen && <span className="label">{item.label}</span>}
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
