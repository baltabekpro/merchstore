import React, { useState } from 'react';
import { useApp } from '../context';
import { Send, ArrowDownLeft, ArrowUpRight, History } from 'lucide-react';

const Wallet = () => {
  const { currentUser, transactions, colleagues, sendCurrency } = useApp();
  const [selectedUser, setSelectedUser] = useState('');
  const [amount, setAmount] = useState<string>(''); 
  const [comment, setComment] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const value = Number(amount);
    
    if(selectedUser && value > 0) {
      sendCurrency(selectedUser, value, comment);
      setAmount('');
      setComment('');
      setSelectedUser('');
    } else {
        alert("Пожалуйста, выберите получателя и укажите корректную сумму.");
    }
  };

  const getTransactionTypeLabel = (type: string) => {
    switch(type) {
      case 'EARNED': return 'ПОЛУЧЕНО';
      case 'SPENT': return 'ПОТРАЧЕНО';
      case 'SENT': return 'ОТПРАВЛЕНО';
      case 'RECEIVED': return 'ПЕРЕВОД';
      default: return type;
    }
  };

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Balance Card */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-brand-900 text-white p-8 rounded-2xl shadow-xl flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <p className="text-brand-200 text-sm font-medium uppercase tracking-wide mb-1">Общий баланс</p>
              <h1 className="text-5xl font-bold mb-2">{currentUser.balance} <span className="text-2xl text-brand-300">Монет</span></h1>
              <p className="text-sm opacity-80">Зарабатывайте больше, выполняя задания.</p>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                <ArrowDownLeft className="text-green-400" />
              </div>
               <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                <ArrowUpRight className="text-red-400" />
              </div>
            </div>
          </div>

          {/* Transaction History */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <History size={20} className="text-slate-400" />
              История транзакций
            </h2>
            <div className="space-y-4">
              {transactions.map(tx => (
                <div key={tx.id} className="flex justify-between items-center p-3 hover:bg-slate-50 rounded-lg transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      tx.type === 'EARNED' || tx.type === 'RECEIVED' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                    }`}>
                      {tx.type === 'EARNED' || tx.type === 'RECEIVED' ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
                    </div>
                    <div>
                      <p className="font-medium text-slate-800">{tx.description}</p>
                      <p className="text-xs text-slate-400">{tx.date} • {getTransactionTypeLabel(tx.type)}</p>
                    </div>
                  </div>
                  <span className={`font-bold ${tx.type === 'EARNED' || tx.type === 'RECEIVED' ? 'text-green-600' : 'text-slate-800'}`}>
                    {tx.type === 'EARNED' || tx.type === 'RECEIVED' ? '+' : '-'}{tx.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Send Currency Form */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 h-fit">
          <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Send size={20} className="text-brand-600" />
            Перевод коллеге
          </h2>
          <p className="text-sm text-slate-500 mb-6">Поблагодарите коллегу переводом монет.</p>
          
          <form onSubmit={handleSend} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Получатель</label>
              <select 
                value={selectedUser}
                onChange={(e) => setSelectedUser(e.target.value)}
                className="w-full p-3 rounded-lg border border-slate-200 bg-white focus:ring-2 focus:ring-brand-500 outline-none transition-all"
                required
              >
                <option value="">Выберите коллегу</option>
                {colleagues.map(c => (
                  <option key={c.id} value={c.id}>{c.name} - {c.department}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Сумма</label>
              <input 
                type="number"
                min="1"
                max={currentUser.balance}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full p-3 rounded-lg border border-slate-200 bg-white focus:ring-2 focus:ring-brand-500 outline-none font-mono transition-all placeholder:text-slate-300"
                placeholder="Введите сумму"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
                Сообщение <span className="text-slate-400 font-normal lowercase">(необязательно)</span>
              </label>
              <textarea 
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full p-3 rounded-lg border border-slate-200 bg-white focus:ring-2 focus:ring-brand-500 outline-none h-24 resize-none transition-all placeholder:text-slate-300"
                placeholder="Например: Спасибо за помощь с отчетом!"
              />
            </div>

            <button 
              type="submit"
              className="w-full py-3 bg-brand-600 text-white rounded-lg font-bold hover:bg-brand-700 transition-colors shadow-lg shadow-brand-200"
            >
              Отправить
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Wallet;