import React, { useState } from 'react';
import { useApp } from '../context';
import { Package, Clock, CheckCircle, XCircle, AlertCircle, Filter, ArrowUpDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const Orders = () => {
  const { orders } = useApp();
  const [statusFilter, setStatusFilter] = useState('Все');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Выполненные': return 'text-green-600 bg-green-50 border-green-200';
      case 'В ожидании': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'Принятые': return 'text-purple-600 bg-purple-50 border-purple-200';
      case 'Отклонённые': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Выполненные': return <CheckCircle size={14} />;
      case 'В ожидании': return <Clock size={14} />;
      case 'Принятые': return <CheckCircle size={14} />;
      case 'Отклонённые': return <XCircle size={14} />;
      default: return <AlertCircle size={14} />;
    }
  };

  const filteredOrders = orders
    .filter(order => statusFilter === 'Все' || order.status === statusFilter)
    .sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
    });

  const statuses = ['Все', 'В ожидании', 'Принятые', 'Отклонённые', 'Выполненные'];

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Мои заказы</h1>
          <p className="text-slate-500">История покупок в магазине Мерча.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
            {/* Sort Button */}
            <button 
                onClick={() => setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc')}
                className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:text-brand-600 hover:border-brand-200 transition-colors"
            >
                <ArrowUpDown size={16} />
                {sortOrder === 'desc' ? 'Сначала новые' : 'Сначала старые'}
            </button>
        </div>
      </header>

      {/* Filter Tabs */}
      <div className="flex overflow-x-auto pb-2 gap-2 scrollbar-hide">
        {statuses.map(status => (
            <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors border ${
                    statusFilter === status 
                    ? 'bg-brand-600 text-white border-brand-600' 
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
            >
                {status}
            </button>
        ))}
      </div>

      {filteredOrders.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-dashed border-slate-200">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
            <Package size={32} />
          </div>
          <h3 className="text-lg font-medium text-slate-800 mb-2">
            {statusFilter === 'Все' ? 'У вас пока нет заказов' : `Заказов со статусом "${statusFilter}" нет`}
          </h3>
          <p className="text-slate-500 mb-6">
             {statusFilter === 'Все' ? 'Самое время потратить накопленные монеты!' : 'Попробуйте изменить параметры фильтрации.'}
          </p>
          {statusFilter === 'Все' && (
              <Link to="/store" className="inline-flex items-center justify-center px-6 py-3 bg-brand-600 text-white font-medium rounded-lg hover:bg-brand-700 transition-colors">
                Перейти в магазин
              </Link>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="hidden md:grid grid-cols-12 gap-4 p-4 border-b border-slate-100 bg-slate-50/50 text-xs font-bold text-slate-500 uppercase tracking-wider">
            <div className="col-span-6">Товар / Задание</div>
            <div className="col-span-2">Дата</div>
            <div className="col-span-2">Стоимость</div>
            <div className="col-span-2">Статус</div>
          </div>
          
          <div className="divide-y divide-slate-100">
            {filteredOrders.map((order) => (
              <div key={order.id} className="p-4 md:grid md:grid-cols-12 md:gap-4 md:items-center flex flex-col gap-4">
                {/* Product Info */}
                <div className="col-span-6 flex items-center gap-4">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-100 flex-shrink-0 border border-slate-100">
                     <img src={order.productImage} alt={order.productName} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">{order.productName}</h3>
                    <p className="text-xs text-slate-400 font-mono">ID: {order.id}</p>
                  </div>
                </div>

                {/* Date (Mobile label included) */}
                <div className="col-span-2 flex md:block justify-between items-center border-b md:border-0 border-slate-50 pb-2 md:pb-0">
                   <span className="md:hidden text-sm text-slate-500">Дата:</span>
                   <span className="text-sm text-slate-700 font-medium">{order.date}</span>
                </div>

                {/* Price (Mobile label included) */}
                <div className="col-span-2 flex md:block justify-between items-center border-b md:border-0 border-slate-50 pb-2 md:pb-0">
                    <span className="md:hidden text-sm text-slate-500">Стоимость:</span>
                    <span className="font-bold text-coin">{order.price} ¢</span>
                </div>

                {/* Status */}
                <div className="col-span-2 flex md:block justify-between items-center">
                   <span className="md:hidden text-sm text-slate-500">Статус:</span>
                   <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(order.status)}`}>
                      {getStatusIcon(order.status)}
                      {order.status}
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;