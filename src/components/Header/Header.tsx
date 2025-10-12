import React from 'react';
import "./Header.scss";


import { Bell, LogIn, Menu } from "lucide-react";

interface HeaderProps {
  onMenuClick: () => void;
  onLoginClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick, onLoginClick }) => {
  return (
    <header className="header">
      <button className="menu-btn" aria-label="menu"  onClick={onMenuClick}>
        <Menu size={24} />
      </button>
      <div className="logo">MyLearning Stack</div>
      <div className="actions">
        <button className="icon-btn">
          <Bell size={22} />
        </button>
        <button className="icon-btn login-btn" onClick={onLoginClick}>
          <LogIn size={22}  /> <span>Login</span>
        </button>
      </div>
    </header>
  );
};

export default Header;