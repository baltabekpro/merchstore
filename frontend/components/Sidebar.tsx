import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Award, ShoppingBag, Wallet, HelpCircle, User, BarChart2, Shield, Package } from 'lucide-react';
import { useApp } from '../context';

const Sidebar = () => {
  const { currentUser, isAuthenticated } = useApp();

  if (!isAuthenticated || !currentUser) {
    return null;
  }

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
      isActive ? 'bg-brand-50 text-brand-600 font-medium' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col h-screen sticky top-0">
      <div className="p-6 border-b border-slate-100 flex items-center gap-2">
        <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold">M</div>
        <span className="text-xl font-bold text-slate-800">MerchStore</span>
      </div>

      <div className="p-4 flex items-center gap-3 mb-2">
        <img src={currentUser.avatar || 'https://picsum.photos/200'} alt="User" className="w-10 h-10 rounded-full border border-slate-200" />
        <div className="overflow-hidden">
          <p className="text-sm font-semibold text-slate-900 truncate">{currentUser.name}</p>
          <div className="flex items-center gap-1 text-coin">
            <Wallet size={12} fill="currentColor" />
            <span className="text-xs font-bold">{currentUser.balance} Монет</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        <NavLink to="/" className={navClass}>
          <LayoutDashboard size={20} />
          Главная
        </NavLink>
        <NavLink to="/badges" className={navClass}>
          <Award size={20} />
          Бейджи
        </NavLink>
        <NavLink to="/store" className={navClass}>
          <ShoppingBag size={20} />
          Магазин
        </NavLink>
        <NavLink to="/orders" className={navClass}>
          <Package size={20} />
          Мои заказы
        </NavLink>
        <NavLink to="/ratings" className={navClass}>
          <BarChart2 size={20} />
          Рейтинг
        </NavLink>
        <NavLink to="/wallet" className={navClass}>
          <Wallet size={20} />
          Кошелек
        </NavLink>
        <NavLink to="/faq" className={navClass}>
          <HelpCircle size={20} />
          FAQ
        </NavLink>
        {currentUser.is_admin && (
          <NavLink to="/admin" className={navClass}>
            <Shield size={20} />
            Админ
          </NavLink>
        )}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <p className="text-xs text-slate-400 text-center">Версия 0.2.0</p>
      </div>
    </aside>
  );
};

export default Sidebar;