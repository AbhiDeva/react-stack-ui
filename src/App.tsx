import React, { useState } from "react";
import Header from "./components/Header/Header";
import Sidebar from "./components/Sidebar/Sidebar";
import Footer from "./components/Footer/Footer";
import "./App.scss";

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="app-container">
      <Header onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} />
      <div className="main-content">
        <Sidebar isOpen={isSidebarOpen} />
        <div className="content">
          <h1>Welcome to React + TypeScript + Sass Demo</h1>
          <p>This is your dashboard area.</p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default App;
