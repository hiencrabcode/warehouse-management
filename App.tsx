
import React, { useState, useEffect } from 'react';
import { User, UserRole, AuthState, AppView } from './types';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Inventory from './components/Inventory';
import UserManagement from './components/UserManagement';

const App: React.FC = () => {
  const [auth, setAuth] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
  });
  const [currentView, setCurrentView] = useState<AppView>('DASHBOARD');

  // Simple persistence simulation
  useEffect(() => {
    const saved = localStorage.getItem('nexus_auth');
    if (saved) {
      setAuth(JSON.parse(saved));
    }
  }, []);

  const handleLogin = (user: User) => {
    const newAuth = { user, isAuthenticated: true };
    setAuth(newAuth);
    localStorage.setItem('nexus_auth', JSON.stringify(newAuth));
  };

  const handleLogout = () => {
    setAuth({ user: null, isAuthenticated: false });
    localStorage.removeItem('nexus_auth');
  };

  if (!auth.isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar 
        currentView={currentView} 
        setView={setCurrentView} 
        user={auth.user!} 
        onLogout={handleLogout} 
      />
      
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {currentView.charAt(0) + currentView.slice(1).toLowerCase()}
            </h1>
            <p className="text-slate-500 text-sm">Welcome back, {auth.user?.fullName}</p>
          </div>
          <div className="flex items-center space-x-4">
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
              {auth.user?.role}
            </span>
          </div>
        </header>

        <div className="max-w-7xl mx-auto">
          {currentView === 'DASHBOARD' && <Dashboard user={auth.user!} />}
          {currentView === 'INVENTORY' && <Inventory user={auth.user!} />}
          {currentView === 'USERS' && <UserManagement user={auth.user!} />}
          {currentView === 'REPORTS' && (
            <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
              <h2 className="text-xl font-semibold mb-4 text-slate-800">Advanced Analytics</h2>
              <p className="text-slate-500">Inventory movement and trend reports coming soon.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
