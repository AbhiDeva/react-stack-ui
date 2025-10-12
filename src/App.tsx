import React, { useState } from "react";
import Header from "./components/Header/Header";
import Sidebar from "./components/Sidebar/Sidebar";
import Footer from "./components/Footer/Footer";
import Login from "./components/Login/Login";
import "./App.scss";

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const handleLoginClick = () => setShowLogin(true);
  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setShowLogin(false);
  };

  return (
    <div className="app-container min-h-screen flex flex-col">
      <Header onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} onLoginClick={handleLoginClick} />
      
      <div className="flex flex-1">
        {isLoggedIn && <Sidebar isOpen={isSidebarOpen} />}
        
        <div className="content flex-1 p-6 relative">
          {!isLoggedIn && showLogin ? (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
              <Login  />
            </div>
          ) : (
            <>
              <h1>Welcome to React + TypeScript + Sass Demo</h1>
              <p>This is your dashboard area.</p>
            </>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default App;
