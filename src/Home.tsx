import Nav from "./components/Nav";
import { useNavigate } from "react-router-dom";
import { useState } from "react";


// import {List} from "phosphor-react";
import type { Transaction } from "./App";

type Props = {
  onAdd: (tx: Transaction) => void;
  transactions: Transaction[];

};


function Home({ onAdd, transactions }: Props) {
const [error, setError] = useState("");

   const navigate = useNavigate();
const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const formData = new FormData(e.currentTarget);
 

  const title = formData.get("title") as string;
  const amount = Number(formData.get("amount"));
  const type = formData.get("type") as "income" | "expense" | "saving";
  const date = formData.get("date") as string;

 
  const missingFields: string[] = [];

  if (!title) missingFields.push("ชื่อรายการ");
  if (!amount) missingFields.push("จำนวนเงิน");
  if (!type) missingFields.push("ประเภท");
  if (!date) missingFields.push("วันที่");

  if (missingFields.length > 0) {
    setError(`คุณยังไม่ได้กรอก ${missingFields.join(" , ")}`);
    return;
  }



  onAdd({
    id: Date.now(),
    title,
    amount,
    type,
    date,
  });
  navigate("/"); 
  e.currentTarget.reset();
};

const totalIncome = transactions
  .filter(t => t.type === "income")
  .reduce((sum, t) => sum + t.amount, 0);

const totalExpense = transactions
  .filter(t => t.type === "expense")
  .reduce((sum, t) => sum + t.amount, 0);

const totalSaving = transactions
  .filter(t => t.type === "saving")
  .reduce((sum, t) => sum + t.amount, 0);

const balance = totalIncome - totalExpense - totalSaving;




  return (
    <>
      <Nav />

 
   <header >
      <div className=" max-w-6xl mx-auto p-6 mb-2 ">
        <div className="grid min-[600px]:grid-cols-2 lg:grid-cols-4 gap-6 text-center">

          <div className="p-4 h-50 bg-red rounded-lg flex flex-col items-center justify-center text-center text-white">
            <h2 className="text-6xl">{balance} ฿</h2>
            <p className="text-xl">คงเหลือ</p>
          </div>


          <div className=" p-4 h-50 bg-cream rounded-lg flex flex-col items-center justify-center text-center text-black">
            <h2 className="text-6xl">{totalIncome} ฿</h2>
            <p className="text-xl">รายได้ทั้งหมด</p>
          </div>

          <div className=" p-4 h-50 bg-red rounded-lg flex flex-col items-center justify-center text-center text-white">
            <h2 className="text-6xl">{totalExpense} ฿</h2>
            <p className="text-xl" >รายจ่ายทั้งหมด</p>
          </div>

          <div className=" p-4 h-50 bg-cream rounded-lg flex flex-col items-center justify-center text-center text-black">
            <h2 className="text-6xl">{totalSaving} ฿</h2>
            <p className="text-xl">เงินเก็บทั้งหมด</p>
          </div>

        </div>
      </div>
    </header>



    {/* //noValidate ไม่ต้องตรวจ required */}
      <form className=" max-w-6xl mx-auto p-6" onSubmit={handleSubmit} noValidate>

        <div className = "bg-red rounded-lg " >
        <div className=" max-w-6xl mx-auto p-6  text-cream ">
          <div className="flex justify-between ">
             <h1 className="text-xl font-bold mb-2">
                เพิ่มรายการ
            </h1>
            <input name="date" type="date" className="input border p-2 rounded-lg text-black" required />
          </div>
          <label className="block mb-1">
            ชื่อรายการ 
          </label>
          <input
            name="title"
            type="text"
            placeholder="เช่น ค่าข้าว, เงินเดือน"
            required
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red transition-all text-black"
          />
        </div>
        <div className="grid lg:grid-cols-2 max-w-6xl gap-6 mx-auto p-6  text-cream">
          <div>
            <label className="block mb-1" >
              จำนวนเงิน
            </label>
             <input
             name="amount"
             type="number"
             required
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red transition-all text-black"
          />
          </div>

          <div>
            <label className="block mb-1">
              ประเภท
            </label>
         <select
            name="type"
            required
            defaultValue=""
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red transition-all text-gray-600"
          >
            <option value="" disabled>
              เลือกประเภท
            </option>
            <option value="income">รายรับ</option>
            <option value="expense">รายจ่าย</option>
            <option value="saving">เงินออม</option>
          </select>


             
          </div>
         
        </div>
         <div className="max-w-6xl mx-auto p-6  text-cream">
             <button 
              type="submit"
              className="w-full bg-amber-50 text-gray-800 py-3 rounded-lg font-semibold  hover:text-red transition"
            >
              บันทึก
            </button>
            {error && (
                <p className="mt-3 text-white text-sm text-center">
                  {error}
                </p>
              )}

          </div>
          </div>
      </form>


    </>
  );
}

export default Home;
