import React from 'react';
import { useApp } from '../context';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Trophy, Medal } from 'lucide-react';

const Ratings = () => {
  const { colleagues, currentUser } = useApp();
  
  const allUsers = [...colleagues, currentUser].sort((a, b) => b.balance - a.balance);
  const top10 = allUsers.slice(0, 10);

  const getRankIcon = (index: number) => {
    if (index === 0) return <Trophy className="text-yellow-400" size={24} fill="currentColor" />;
    if (index === 1) return <Medal className="text-slate-400" size={24} fill="currentColor" />;
    if (index === 2) return <Medal className="text-orange-400" size={24} fill="currentColor" />;
    return <span className="font-bold text-slate-400 w-6 text-center">{index + 1}</span>;
  };

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Рейтинг</h1>
        <p className="text-slate-500">Лучшие сотрудники и коллекционеры монет.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Table View */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50/50">
            <h2 className="font-bold text-slate-800">Топ 10 сотрудников</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {top10.map((user, index) => (
              <div key={user.id} className={`p-4 flex items-center gap-4 ${user.id === currentUser.id ? 'bg-brand-50' : ''}`}>
                <div className="flex-shrink-0">
                  {getRankIcon(index)}
                </div>
                <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
                <div className="flex-1">
                  <p className="font-semibold text-slate-900 flex items-center gap-2">
                    {user.name}
                    {user.id === currentUser.id && <span className="text-xs bg-brand-200 text-brand-800 px-2 py-0.5 rounded-full">Вы</span>}
                  </p>
                  <p className="text-xs text-slate-500">{user.department}</p>
                </div>
                <div className="font-mono font-bold text-coin">{user.balance}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart View */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex flex-col">
          <h2 className="font-bold text-slate-800 mb-6">Показатели отделов</h2>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={top10.slice(0, 5)} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={80} tick={{fontSize: 12}} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="balance" fill="#0ea5e9" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-center text-slate-400 mt-4">Показаны топ-5 по балансу</p>
        </div>

      </div>
    </div>
  );
};

export default Ratings;