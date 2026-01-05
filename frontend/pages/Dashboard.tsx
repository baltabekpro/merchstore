import React from 'react';
import { useApp } from '../context';
import { ArrowRight, Star, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BadgeStatus } from '../types';

const Dashboard = () => {
  const { news, products, currentUser, badges, loading } = useApp();

  if (loading) {
    return <div className="flex justify-center items-center h-64">Загрузка...</div>;
  }

  if (!currentUser) {
    return <div className="flex justify-center items-center h-64">Пожалуйста, войдите в систему</div>;
  }

  const activeBadges = badges.filter(b => b.status === BadgeStatus.IN_PROGRESS);

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">С возвращением, {currentUser.name.split(' ')[0]}!</h1>
          <p className="text-slate-500">Новости компании Altel на сегодня.</p>
        </div>
      </header>

      {/* Hero News */}
      {news.length > 0 && (
        <section className="relative rounded-2xl overflow-hidden bg-brand-900 text-white shadow-xl">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-900 via-transparent to-transparent z-10"></div>
          <img src={news[0].image_url || news[0].imageUrl} alt="News" className="absolute inset-0 w-full h-full object-cover opacity-50" />
          <div className="relative z-20 p-8 max-w-lg">
            <span className="inline-block px-3 py-1 bg-brand-500 text-xs font-bold rounded-full mb-4">НОВОСТИ</span>
            <h2 className="text-3xl font-bold mb-2">{news[0].title}</h2>
            <p className="text-brand-100 mb-6">{news[0].summary}</p>
            <button className="bg-white text-brand-900 px-6 py-2 rounded-lg font-semibold hover:bg-brand-50 transition-colors">
              Подробнее
            </button>
          </div>
        </section>
      )}

      {/* Stats / Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
          <p className="text-slate-500 text-sm mb-1">Баланс</p>
          <p className="text-2xl font-bold text-coin">{currentUser.balance} ¢</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
          <p className="text-slate-500 text-sm mb-1">Активные бейджи</p>
          <p className="text-2xl font-bold text-brand-600">{activeBadges.length}</p>
        </div>
        <Link to="/wallet" className="bg-brand-50 p-4 rounded-xl border border-brand-100 hover:bg-brand-100 transition flex flex-col justify-center items-center text-brand-600">
          <TrendingUp size={24} className="mb-2" />
          <span className="font-semibold text-sm">Отправить</span>
        </Link>
        <Link to="/store" className="bg-purple-50 p-4 rounded-xl border border-purple-100 hover:bg-purple-100 transition flex flex-col justify-center items-center text-purple-600">
          <Star size={24} className="mb-2" />
          <span className="font-semibold text-sm">В магазин</span>
        </Link>
      </div>

      {/* New Products */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-slate-800">Новинки</h3>
          <Link to="/store" className="text-brand-600 text-sm font-medium flex items-center hover:underline">
            Все <ArrowRight size={16} className="ml-1" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.slice(0, 4).map(product => (
            <div key={product.id} className="bg-white rounded-xl shadow-sm overflow-hidden border border-slate-100 group">
              <div className="aspect-square relative overflow-hidden">
                <img src={product.image_url || product.imageUrl} alt={product.name} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                {product.is_new && (
                  <span className="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded">NEW</span>
                )}
              </div>
              <div className="p-3">
                <h4 className="font-medium text-slate-900 truncate">{product.name}</h4>
                <p className="text-coin font-bold text-sm mt-1">{product.price} Монет</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;