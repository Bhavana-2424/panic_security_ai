import React from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { Shield, Home as HomeIcon, Activity, AlertTriangle } from 'lucide-react';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Alters from './pages/Alters';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        {/* Sidebar Navigation */}
        <aside className="sidebar">
          <div className="sidebar-header">
            <Shield className="shield-icon" size={28} />
            <h2>Panic AI</h2>
          </div>
          
          <nav className="nav-links">
            <NavLink to="/" className={({ isActive }) => \`nav-link \${isActive ? 'active' : ''}\`} end>
              <HomeIcon size={20} />
              Overview
            </NavLink>
            <NavLink to="/dashboard" className={({ isActive }) => \`nav-link \${isActive ? 'active' : ''}\`}>
              <Activity size={20} />
              Live Dashboard
            </NavLink>
            <NavLink to="/logs" className={({ isActive }) => \`nav-link \${isActive ? 'active' : ''}\`}>
              <AlertTriangle size={20} />
              Alert Logs
            </NavLink>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/logs" element={<Alters />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
