import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Award, ShoppingBag, Wallet, Menu } from 'lucide-react';

const MobileNav = () => {
  const navClass = ({ isActive }: { isActive: boolean }) =>
    `flex flex-col items-center justify-center w-full h-full text-xs gap-1 ${
      isActive ? 'text-brand-600' : 'text-slate-400'
    }`;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 h-16 flex items-center justify-around z-50 pb-safe">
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
      <NavLink to="/wallet" className={navClass}>
        <Wallet size={20} />
        Кошелек
      </NavLink>
    </div>
  );
};

export default MobileNav;