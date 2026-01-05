import React, { useState } from 'react';
import { useApp } from '../context';
import { Settings, Users, Package, Award, Plus } from 'lucide-react';

const Admin = () => {
  const { badges, products, colleagues, createUser } = useApp();
  const [showCreateUser, setShowCreateUser] = useState(false);
  const [userForm, setUserForm] = useState({
    name: '',
    email: '',
    password: '',
    avatar: '',
    department: '',
    job_title: ''
  });
  const [error, setError] = useState('');

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await createUser(userForm);
      setUserForm({
        name: '',
        email: '',
        password: '',
        avatar: '',
        department: '',
        job_title: ''
      });
      setShowCreateUser(false);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Ошибка при создании пользователя');
    }
  };

  const handleUserFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800">Панель администратора</h1>
        <button className="bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-700 transition-colors shadow-sm">
            Экспорт отчетов
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-purple-100 text-purple-600 rounded-lg"><Award /></div>
          <div>
            <p className="text-2xl font-bold text-slate-800">{badges.length}</p>
            <p className="text-slate-500 text-sm">Всего бейджей</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-lg"><Package /></div>
          <div>
            <p className="text-2xl font-bold text-slate-800">{products.length}</p>
            <p className="text-slate-500 text-sm">Товары</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-green-100 text-green-600 rounded-lg"><Users /></div>
          <div>
            <p className="text-2xl font-bold text-slate-800">{colleagues.length + 1}</p>
            <p className="text-slate-500 text-sm">Пользователи</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <h3 className="font-bold text-slate-800">Управление пользователями</h3>
            <button
              onClick={() => setShowCreateUser(!showCreateUser)}
              className="bg-brand-600 text-white px-3 py-1 rounded-lg text-sm font-medium hover:bg-brand-700 transition-colors flex items-center gap-1"
            >
              <Plus size={16} />
              Создать пользователя
            </button>
        </div>
        {showCreateUser && (
          <div className="p-6 border-b border-slate-100">
            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4">
                {error}
              </div>
            )}
            <form onSubmit={handleCreateUser} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Имя
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={userForm.name}
                    onChange={handleUserFormChange}
                    required
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={userForm.email}
                    onChange={handleUserFormChange}
                    required
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Пароль
                  </label>
                  <input
                    type="password"
                    name="password"
                    value={userForm.password}
                    onChange={handleUserFormChange}
                    required
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Аватар (URL)
                  </label>
                  <input
                    type="url"
                    name="avatar"
                    value={userForm.avatar}
                    onChange={handleUserFormChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Отдел
                  </label>
                  <input
                    type="text"
                    name="department"
                    value={userForm.department}
                    onChange={handleUserFormChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Должность
                  </label>
                  <input
                    type="text"
                    name="job_title"
                    value={userForm.job_title}
                    onChange={handleUserFormChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-700 transition-colors"
                >
                  Создать
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateUser(false)}
                  className="bg-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-300 transition-colors"
                >
                  Отмена
                </button>
              </div>
            </form>
          </div>
        )}
        <div className="p-8 text-center text-slate-500">
            <Users className="mx-auto mb-2 opacity-20" size={48} />
            <p>Здесь можно управлять пользователями системы.</p>
        </div>
      </div>
    </div>
  );
};

export default Admin;