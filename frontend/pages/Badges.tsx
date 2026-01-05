import React, { useState } from 'react';
import { useApp } from '../context';
import { BadgeStatus } from '../types';
import { Filter, CheckCircle, Clock, Lock, PlayCircle, Award, ListTodo, CheckSquare } from 'lucide-react';

type Tab = 'available' | 'active' | 'completed';

const Badges = () => {
  const { badges, takeBadge } = useApp();
  const [activeTab, setActiveTab] = useState<Tab>('available');

  const getBadgesByTab = () => {
    switch (activeTab) {
      case 'available':
        return badges.filter(b => b.status === BadgeStatus.AVAILABLE);
      case 'active':
        return badges.filter(b => b.status === BadgeStatus.IN_PROGRESS || b.status === BadgeStatus.PENDING_APPROVAL);
      case 'completed':
        return badges.filter(b => b.status === BadgeStatus.COMPLETED);
      default:
        return badges;
    }
  };

  const currentBadges = getBadgesByTab();

  const getStatusIcon = (status: BadgeStatus) => {
    switch(status) {
      case BadgeStatus.COMPLETED: return <CheckCircle className="text-green-500" size={18} />;
      case BadgeStatus.IN_PROGRESS: return <Clock className="text-blue-500" size={18} />;
      case BadgeStatus.PENDING_APPROVAL: return <Clock className="text-orange-500" size={18} />;
      case BadgeStatus.AVAILABLE: return <PlayCircle className="text-slate-400" size={18} />;
      default: return <Lock className="text-slate-300" size={18} />;
    }
  };

  const getStatusColor = (status: BadgeStatus) => {
    switch(status) {
      case BadgeStatus.COMPLETED: return 'bg-green-50 text-green-700 border-green-200';
      case BadgeStatus.IN_PROGRESS: return 'bg-blue-50 text-blue-700 border-blue-200';
      case BadgeStatus.PENDING_APPROVAL: return 'bg-orange-50 text-orange-700 border-orange-200';
      case BadgeStatus.AVAILABLE: return 'bg-white text-slate-600 border-slate-200';
      default: return 'bg-slate-50 text-slate-400 border-slate-200';
    }
  };

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <header className="flex flex-col gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Бейджи и Задания</h1>
          <p className="text-slate-500">Выбирайте задания, отслеживайте прогресс и получайте награды.</p>
        </div>
        
        {/* Tabs */}
        <div className="flex p-1 bg-slate-100 rounded-xl self-start">
          <button 
            onClick={() => setActiveTab('available')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'available' 
              ? 'bg-white text-brand-600 shadow-sm' 
              : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <ListTodo size={16} />
            Доступные
          </button>
          <button 
            onClick={() => setActiveTab('active')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'active' 
              ? 'bg-white text-brand-600 shadow-sm' 
              : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <Clock size={16} />
            Мои активные
            <span className="bg-brand-100 text-brand-600 px-1.5 py-0.5 rounded-full text-xs">
              {badges.filter(b => b.status === BadgeStatus.IN_PROGRESS || b.status === BadgeStatus.PENDING_APPROVAL).length}
            </span>
          </button>
          <button 
            onClick={() => setActiveTab('completed')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'completed' 
              ? 'bg-white text-green-600 shadow-sm' 
              : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <Award size={16} />
            Достижения
          </button>
        </div>
      </header>

      {currentBadges.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-200">
           <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
             <Filter size={32} />
           </div>
           <h3 className="text-lg font-medium text-slate-900">В этом разделе пока пусто</h3>
           <p className="text-slate-500">Попробуйте переключить вкладку.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentBadges.map(badge => (
            <div key={badge.id} className={`relative rounded-xl border p-5 transition-all hover:shadow-md ${getStatusColor(badge.status)}`}>
              <div className="flex justify-between items-start mb-4">
                <img src={badge.imageUrl} alt={badge.title} className="w-16 h-16 rounded-lg object-cover bg-slate-200" />
                <div className="flex flex-col items-end">
                  <span className="flex items-center gap-1 text-sm font-semibold mb-1">
                    {getStatusIcon(badge.status)}
                    {badge.status}
                  </span>
                  <span className="text-coin font-bold">+{badge.reward} ¢</span>
                </div>
              </div>
              
              <div className="mb-4">
                <span className="text-xs font-semibold tracking-wider opacity-60 uppercase">{badge.category}</span>
                <h3 className="text-lg font-bold mb-1">{badge.title}</h3>
                <p className="text-sm opacity-80 h-10 line-clamp-2">{badge.description}</p>
              </div>
              
              <div className="pt-4 border-t border-current border-opacity-10">
                {badge.status === BadgeStatus.AVAILABLE ? (
                  <button 
                    onClick={() => takeBadge(badge.id)}
                    className="w-full py-2 bg-brand-600 text-white rounded-lg font-medium hover:bg-brand-700 transition-colors"
                  >
                    Взять задание
                  </button>
                ) : badge.status === BadgeStatus.IN_PROGRESS ? (
                  <button className="w-full py-2 bg-white bg-opacity-70 text-brand-700 rounded-lg font-medium border border-brand-200 hover:bg-brand-50 transition-colors">
                    Отправить отчет
                  </button>
                ) : (
                  <div className="w-full py-2 text-center text-sm font-medium opacity-70">
                    {badge.status === BadgeStatus.PENDING_APPROVAL && 'Ожидает проверки'}
                    {badge.status === BadgeStatus.COMPLETED && 'Награда получена'}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Badges;