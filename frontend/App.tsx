import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import MobileNav from './components/MobileNav';
import { AppProvider, useApp } from './context';

// Pages
import Dashboard from './pages/Dashboard';
import Badges from './pages/Badges';
import Store from './pages/Store';
import Wallet from './pages/Wallet';
import Ratings from './pages/Ratings';
import FAQ from './pages/FAQ';
import Admin from './pages/Admin';
import Orders from './pages/Orders';
import Login from './pages/Login';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, loading } = useApp();

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Загрузка...</div>;
  }

  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
};

const App = () => {
  return (
    <AppProvider>
      <Router>
        <div className="flex bg-slate-50 min-h-screen font-sans text-slate-900">
          <Sidebar />
          <main className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full overflow-y-auto h-screen">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/badges" element={<ProtectedRoute><Badges /></ProtectedRoute>} />
              <Route path="/store" element={<ProtectedRoute><Store /></ProtectedRoute>} />
              <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
              <Route path="/wallet" element={<ProtectedRoute><Wallet /></ProtectedRoute>} />
              <Route path="/ratings" element={<ProtectedRoute><Ratings /></ProtectedRoute>} />
              <Route path="/faq" element={<ProtectedRoute><FAQ /></ProtectedRoute>} />
              <Route path="/admin" element={<ProtectedRoute><Admin /></ProtectedRoute>} />
            </Routes>
          </main>
          <MobileNav />
        </div>
      </Router>
    </AppProvider>
  );
};

export default App;