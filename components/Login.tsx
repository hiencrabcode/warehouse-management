
import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { mockUsers } from '../services/mockData';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate auth check
    const user = mockUsers.find(u => u.username === username);
    if (user && password === 'admin') { // Basic dummy password check
      onLogin(user);
    } else {
      setError('Invalid username or password. Try username "admin" with password "admin"');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center font-bold text-white text-3xl mx-auto mb-4 shadow-xl shadow-blue-600/20">
            N
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Nexus WMS</h1>
          <p className="text-slate-400">Inventory intelligence for modern commerce</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-slate-800 p-8 rounded-3xl shadow-2xl border border-slate-700/50 space-y-6">
          {error && (
            <div className="p-3 bg-red-900/30 border border-red-500/50 text-red-200 text-xs rounded-xl font-medium animate-shake">
              {error}
            </div>
          )}

          <div>
            <label className="block text-slate-300 text-sm font-semibold mb-2">Username</label>
            <input 
              type="text" 
              required
              placeholder="e.g. admin"
              className="w-full px-5 py-3 bg-slate-900/50 border border-slate-700 rounded-2xl text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-slate-300 text-sm font-semibold mb-2">Password</label>
            <input 
              type="password" 
              required
              placeholder="••••••••"
              className="w-full px-5 py-3 bg-slate-900/50 border border-slate-700 rounded-2xl text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-600/20 transition-all active:scale-95"
          >
            Sign In to Dashboard
          </button>

          <div className="text-center pt-4">
            <p className="text-slate-500 text-xs">
              Secure Cloud Infrastructure powered by Nexus OS
            </p>
          </div>
        </form>

        <div className="mt-8 flex justify-center space-x-6">
          <div className="text-slate-500 text-xs text-center border-r border-slate-700 pr-6">
            <span className="block font-bold text-slate-400">ADMIN</span>
            admin / admin
          </div>
          <div className="text-slate-500 text-xs text-center border-r border-slate-700 pr-6">
            <span className="block font-bold text-slate-400">MANAGER</span>
            manager1 / admin
          </div>
          <div className="text-slate-500 text-xs text-center">
            <span className="block font-bold text-slate-400">STAFF</span>
            staff1 / admin
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
