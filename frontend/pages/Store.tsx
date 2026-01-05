import React, { useState } from 'react';
import { useApp } from '../context';
import { ShoppingBag, Search } from 'lucide-react';

const Store = () => {
  const { products, currentUser, buyProduct, loading } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('Все');
  const [buyingId, setBuyingId] = useState<string | null>(null);

  if (loading) {
    return <div className="flex justify-center items-center h-64">Загрузка...</div>;
  }

  if (!currentUser) {
    return <div className="flex justify-center items-center h-64">Пожалуйста, войдите в систему</div>;
  }

  const handleBuyProduct = async (productId: string) => {
    setBuyingId(productId);
    try {
      await buyProduct(productId);
      alert('Заказ успешно оформлен!');
    } catch (error: any) {
      alert(error.response?.data?.detail || 'Ошибка при покупке');
    } finally {
      setBuyingId(null);
    }
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'Все' || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = ['Все', ...Array.from(new Set(products.map(p => p.category).filter(Boolean)))];

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <header className="bg-gradient-to-r from-purple-600 to-brand-600 text-white p-8 rounded-2xl shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">Магазин наград</h1>
            <p className="text-purple-100 mt-1">Потратьте заработанные монеты на эксклюзивный мерч.</p>
          </div>
          <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-lg border border-white/30 text-white flex items-center gap-2">
            <ShoppingBag size={20} />
            <span className="font-bold">{currentUser.balance} Монет доступно</span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Поиск товаров..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white text-slate-900 outline-none focus:ring-2 focus:ring-purple-300 shadow-sm"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-4 py-3 rounded-xl font-medium whitespace-nowrap transition-colors ${categoryFilter === cat ? 'bg-white text-brand-900' : 'bg-white/20 text-white hover:bg-white/30'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map(product => (
          <div key={product.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden group flex flex-col">
            <div className="aspect-[4/3] relative overflow-hidden bg-slate-100">
              <img src={product.image_url || product.imageUrl} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              {product.is_new && (
                <span className="absolute top-3 left-3 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded shadow-sm">NEW</span>
              )}
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex-1">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{product.category}</span>
                <h3 className="font-bold text-lg text-slate-800 mb-1">{product.name}</h3>
                <p className="text-sm text-slate-500 line-clamp-2 mb-4">{product.description}</p>
              </div>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-50">
                <span className="text-xl font-bold text-coin">{product.price} ¢</span>
                <button
                  onClick={() => handleBuyProduct(product.id)}
                  disabled={currentUser.balance < product.price || buyingId === product.id}
                  className={`px-4 py-2 rounded-lg font-semibold text-sm transition-colors ${
                    currentUser.balance >= product.price && buyingId !== product.id
                    ? 'bg-brand-600 text-white hover:bg-brand-700'
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  {buyingId === product.id ? 'Покупка...' : currentUser.balance >= product.price ? 'Купить' : 'Мало монет'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Store;