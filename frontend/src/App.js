import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Robots from './pages/Robots';
import Alerts from './pages/Alerts';
import Meteocontrol from './pages/Meteocontrol';
import ActivityLogs from './pages/ActivityLogs';
import Schedule from './pages/Schedule';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import Login from './pages/Login';

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const user = JSON.parse(localStorage.getItem('roms_user'));

  const handleLogin = () => setIsLoggedIn(true);

  const handleLogout = () => {
    localStorage.removeItem('roms_user');
    setIsLoggedIn(false);
  };

  const canAccess = (requiredAccess) => {
    const levels = { view: 0, data: 1, control: 2, full: 3 };
    const userLevel = levels[user?.access] ?? 0;
    const required = levels[requiredAccess] ?? 0;
    return userLevel >= required;
  };

  const AccessDenied = () => (
    <div className="page">
      <div className="page-card" style={{ textAlign: 'center', padding: '60px 28px' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#172b4d', marginBottom: '12px' }}>
          Access Restricted
        </div>
        <p style={{ color: '#6b778c', fontSize: '0.95rem' }}>
          Your role (<strong>{user?.role}</strong>) does not have permission to view this page.
        </p>
      </div>
    </div>
  );

  if (!isLoggedIn) {
    return (
      <Routes>
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <div className="app">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapsed={() => setSidebarCollapsed(prev => !prev)}
      />
      <div className="main-content">
        <Routes>
          {/* All roles */}
          <Route path="/" element={<Dashboard />} />
          <Route path="/meteocontrol" element={<Meteocontrol />} />
          <Route path="/profile" element={<Profile onLogout={handleLogout} />} />

          {/* Guest+: view robots and alerts, no control */}
          <Route path="/robots" element={<Robots readOnly={!canAccess('control')} />} />
          <Route path="/alerts" element={<Alerts canAcknowledge={canAccess('control')} />} />

          {/* Researcher+: activity logs with export */}
          <Route path="/activity-logs" element={
            canAccess('data') ? <ActivityLogs canExport={true} /> : <AccessDenied />
          } />

          {/* Operator+: schedule */}
          <Route path="/schedule" element={
            canAccess('control') ? <Schedule /> : <AccessDenied />
          } />

          {/* Admin only */}
          <Route path="/settings" element={
            canAccess('full') ? <Settings /> : <AccessDenied />
          } />

          <Route path="/login" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;