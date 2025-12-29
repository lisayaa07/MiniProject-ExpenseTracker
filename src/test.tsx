import React, { useState, useRef, useMemo } from 'react';
import { Smile, Frown, Heart, Trash2, Wallet, Menu } from 'lucide-react';
import './App.css';
// --- Interfaces ---
interface Transaction {
  id: number;
  title: string;
  amount: number;
  type: 'income' | 'expense' | 'savings'; 
  date: string;
}

interface Summary {
  income: number;
  expense: number;
  savings: number;
  balance: number;
}

export default function App() {
  // --- State ---
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: 1, title: 'เงินเดือน', amount: 25000, type: 'income', date: '2023-12-01' },
    { id: 2, title: 'กินข้าว', amount: 150, type: 'expense', date: '2023-12-02' },
    { id: 3, title: 'ฝากประจำ', amount: 2000, type: 'savings', date: '2023-12-03' },
  ]);

  // --- Refs ---
  const nameInputRef = useRef<HTMLInputElement>(null);

  // --- Derived State (คำนวณสด) ---
  const summary = useMemo<Summary>(() => {
    return transactions.reduce(
      (acc, curr) => {
        if (curr.type === 'income') {
          acc.income += curr.amount;
          acc.balance += curr.amount;
        } else if (curr.type === 'expense') {
          acc.expense += curr.amount;
          acc.balance -= curr.amount;
        } else if (curr.type === 'savings') {
          acc.savings += curr.amount;
          // เงินออมถือเป็นรายจ่ายที่จ่ายให้ตัวเอง (หักออกจากกระเป๋าตังค์ไปเข้ากระปุก)
          acc.balance -= curr.amount; 
        }
        return acc;
      },
      { income: 0, expense: 0, savings: 0, balance: 0 }
    );
  }, [transactions]);

  // --- Handlers ---
  const handleAddTransaction = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const title = formData.get('title') as string;
    const amountStr = formData.get('amount') as string;
    const amount = parseFloat(amountStr);
    const type = formData.get('type') as 'income' | 'expense' | 'savings';
    const date = (formData.get('date') as string) || new Date().toISOString().split('T')[0];

    if (!title || isNaN(amount)) return;

    const newTransaction: Transaction = {
      id: Date.now(),
      title,
      amount,
      type,
      date,
    };

    setTransactions(prev => [newTransaction, ...prev]);
    e.currentTarget.reset();

    // Auto Focus กลับไปช่องชื่อรายการ (Ref)
    setTimeout(() => {
        nameInputRef.current?.focus();
    }, 50);
  };

  const removeTransaction = (id: number) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  // Helper เลือกไอคอนตาม Type (เลียนแบบ Phosphor ของคุณ)
  const getIcon = (type: string) => {
    switch (type) {
      case 'income': return <Smile className="w-8 h-8 text-green-700" />;
      case 'expense': return <Frown className="w-8 h-8 text-red-700" />;
      case 'savings': return <Heart className="w-8 h-8 text-pink-400 fill-current" />;
      default: return <Wallet />;
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      
      {/* --- Nav Component --- */}
      <nav className="border-b p-4 shadow-sm bg-white sticky top-0 z-10">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
            <h1 className="font-bold text-xl flex items-center gap-2">
                <Wallet className="text-red-600" /> My Wallet
            </h1>
            <Menu className="text-gray-500" />
        </div>
      </nav>

      {/* --- Header Summary (Grid 4 ช่องจาก Home.tsx) --- */}
      <header className="max-w-6xl mx-auto p-4 md:p-6 mb-2">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
            <div className="border p-4 rounded-xl shadow-sm bg-white">
              <h2 className="text-gray-400 text-sm">คงเหลือ</h2>
              <p className="text-2xl font-bold">฿{summary.balance.toLocaleString()}</p>
            </div>
            <div className="border p-4 rounded-xl shadow-sm bg-green-50 border-green-100">
              <h2 className="text-green-600 text-sm">รายรับ</h2>
              <p className="text-xl font-bold text-green-700">฿{summary.income.toLocaleString()}</p>
            </div>
            <div className="border p-4 rounded-xl shadow-sm bg-red-50 border-red-100">
              <h2 className="text-red-600 text-sm">รายจ่าย</h2>
              <p className="text-xl font-bold text-red-700">฿{summary.expense.toLocaleString()}</p>
            </div>
            <div className="border p-4 rounded-xl shadow-sm bg-pink-50 border-pink-100">
              <h2 className="text-pink-600 text-sm">เงินออม</h2>
              <p className="text-xl font-bold text-pink-600">฿{summary.savings.toLocaleString()}</p>
            </div>
          </div>
      </header>

      {/* --- Main Content Layout --- */}
      <div className="max-w-6xl mx-auto p-4 md:p-6 grid lg:grid-cols-12 gap-8">
        
        {/* --- Form Section (จาก Home.tsx - สีแดง ตัวครีม) --- */}
        <section className="lg:col-span-5">
            <form onSubmit={handleAddTransaction} className="bg-red-600 rounded-2xl p-6 text-orange-50 shadow-lg sticky top-24">
                <div className="flex justify-between items-center mb-6 border-b border-red-500 pb-4">
                    <h1 className="text-xl font-bold flex items-center gap-2">
                        เพิ่มรายการ
                    </h1>
                    <input 
                        type="date" 
                        name="date"
                        defaultValue={new Date().toISOString().split('T')[0]}
                        className="bg-white/20 border border-red-400 rounded-lg px-3 py-1 text-sm text-white focus:outline-none" 
                    />
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block mb-1 text-sm opacity-90">ชื่อรายการ</label>
                        <input
                            ref={nameInputRef}
                            name="title"
                            type="text"
                            placeholder="เช่น ค่าข้าว, เงินเดือน"
                            className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-300 text-black transition-all placeholder-gray-400"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block mb-1 text-sm opacity-90">จำนวนเงิน</label>
                            <input
                                name="amount"
                                type="number"
                                step="0.01"
                                placeholder="0.00"
                                className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-300 text-black transition-all placeholder-gray-400"
                                required
                            />
                        </div>

                        <div>
                            <label className="block mb-1 text-sm opacity-90">ประเภท</label>
                            <select 
                                name="type"
                                className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-300 text-gray-700 transition-all appearance-none cursor-pointer"
                            >
                                <option value="income" className="text-green-600">รายรับ</option>
                                <option value="expense" className="text-red-600">รายจ่าย</option>
                                <option value="savings" className="text-pink-600">เงินออม</option>
                            </select>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full mt-4 bg-orange-50 text-red-700 py-3 rounded-lg font-bold hover:bg-white transition-colors shadow-md"
                    >
                        บันทึก
                    </button>
                </div>
            </form>
        </section>

        {/* --- List Section (จาก List.tsx - พื้นเหลืองนวล) --- */}
        <section className="lg:col-span-7 space-y-4">
            <h2 className="text-xl font-bold text-gray-700 pl-1 border-l-4 border-red-600">
                รายการย้อนหลัง
            </h2>
            
            <div className="space-y-3">
                {transactions.length === 0 ? (
                    <div className="text-center py-12 bg-gray-50 border-2 border-dashed rounded-lg text-gray-400">
                        ไม่มีรายการบันทึก
                    </div>
                ) : (
                    transactions.map((t) => (
                        <div key={t.id} className="max-w-6xl mx-auto p-4 rounded-xl flex items-center justify-between bg-amber-50 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-4">
                                {/* Icon */}
                                {getIcon(t.type)}

                                <div>
                                    <h3 className="font-bold text-gray-800">{t.title}</h3>
                                    <p className="text-xs text-gray-500">{t.date}</p>
                                </div>
                            </div>
                    
                            <div className="flex items-center gap-4">
                                <span className={`font-bold text-lg ${
                                    t.type === 'income' ? 'text-green-700' : 
                                    t.type === 'expense' ? 'text-red-700' : 'text-pink-600'
                                }`}>
                                    {t.type === 'income' ? '+' : '-'}
                                    {t.amount.toLocaleString()} ฿
                                </span>

                                <button 
                                    onClick={() => removeTransaction(t.id)}
                                    className="text-gray-400 hover:text-red-600 transition-colors p-2 hover:bg-red-50 rounded-full"
                                >
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </section>

      </div>
    </div>
  );
}