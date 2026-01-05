import React from 'react';
import { HelpCircle } from 'lucide-react';

const FAQ = () => {
  const faqs = [
    { q: "Как заработать монеты?", a: "Вы можете заработать монеты, выполняя задания (бейджи), получая благодарности от коллег или участвуя в мероприятиях компании." },
    { q: "Сгорают ли монеты?", a: "Нет, ваши монеты не сгорают, пока вы являетесь сотрудником компании." },
    { q: "Можно ли вывести монеты на карту?", a: "Нет, монеты предназначены только для внутреннего использования и обмена на товары в Магазине Мерча." },
    { q: "Сколько времени занимает проверка бейджа?", a: "Подтверждение выполнения задания обычно рассматривается вашим руководителем или HR в течение 3 рабочих дней." },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20 md:pb-0">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-100 text-brand-600 rounded-full mb-4">
          <HelpCircle size={32} />
        </div>
        <h1 className="text-3xl font-bold text-slate-900">Часто задаваемые вопросы</h1>
        <p className="text-slate-500 mt-2">Все, что нужно знать о нашем магазине.</p>
      </div>

      <div className="space-y-4">
        {faqs.map((item, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <h3 className="font-bold text-lg text-slate-800 mb-2">{item.q}</h3>
            <p className="text-slate-600 leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;