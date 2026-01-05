import Nav from "./components/Nav";
import {Smiley,SmileySad,Heart,Trash} from "phosphor-react";
import type { Transaction } from "./App";
import { useState } from "react";

  type Props = {
    transactions: Transaction[];
    onDelete: (id: number) => void;
  };

  function List({ transactions, onDelete }: Props) {
    const [openConfirm, setOpenConfirm] = useState(false);
    const [deleteId, setDeleteId] = useState<number | null>(null);

    const [typeFilter, setTypeFilter] = useState<
    "all" | "income" | "expense" | "saving"
  >("all");

 const [dateFilter, setDateFilter] = useState("");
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
  const filteredTransactions = transactions.filter((t) => {
  const matchType =
    typeFilter === "all" ? true : t.type === typeFilter;

  const matchDate =
    dateFilter === "" ? true : t.date === dateFilter;

  return matchType && matchDate;
});

  
    return(
        <div>
        <Nav />
        <header className="max-w-sm p-3 mb-4 mx-auto">
            <div className="grid grid-cols-2 gap-2 ">
                <div>
                   <select
                      className="
                        border p-2 rounded-lg w-full
                        bg-white text-black border-gray-300
                        dark:bg-gray-800 dark:text-white dark:border-gray-600
                        focus:outline-none focus:ring-2 focus:ring-red
                      "
                      value={typeFilter}
                      onChange={(e) =>
                        setTypeFilter(
                          e.target.value as "all" | "income" | "expense" | "saving"
                        )
                      }
                    >
                      <option value="all">ทั้งหมด</option>
                      <option value="income">รายรับ</option>
                      <option value="expense">รายจ่าย</option>
                      <option value="saving">เงินออม</option>
                    </select>


                </div>
                <div className="border p-2 rounded-lg
                    bg-white text-black border-gray-300
                    dark:bg-gray-800 dark:text-white dark:border-gray-600
                    focus:outline-none w-full">
                    <input
                        type="date"
                        className="w-full"
                        value={dateFilter}
                        onChange={(e) => setDateFilter(e.target.value)}
                      />

                </div>
            </div>
        </header>
        <main>
             <div className=" max-w-6xl mx-auto p-6 mb-2 ">
        <div className="grid min-[600px]:grid-cols-2 lg:grid-cols-4 gap-6 text-center">

          <div className="p-4 h-50 bg-red  rounded-lg flex flex-col items-center justify-center text-center text-white">
            <h2 className="text-6xl">{balance} ฿</h2>
            <p className="text-xl">คงเหลือ</p>
          </div>


          <div className=" p-4 h-50 bg-cream rounded-lg flex flex-col items-center justify-center text-center  text-text-main">
            <h2 className="text-6xl">{totalIncome} ฿</h2>
            <p className="text-xl">รายได้ทั้งหมด</p>
          </div>

          <div className=" p-4 h-50 bg-red rounded-lg flex flex-col items-center justify-center text-center text-white">
            <h2 className="text-6xl">{totalExpense} ฿</h2>
            <p className="text-xl" >รายจ่ายทั้งหมด</p>
          </div>

          <div className=" p-4 h-50 bg-cream rounded-lg flex flex-col items-center justify-center text-center  text-text-main">
            <h2 className="text-6xl">{totalSaving} ฿</h2>
            <p className="text-xl">เงินเก็บทั้งหมด</p>
          </div>

        </div>
      </div>
        </main>
        <main>
    <div className="max-w-6xl mx-auto p-2 mb-6 rounded-lg bg-red">
        
     <h2 className="mb-2 text-2xl text-white">รายการ</h2>

   {filteredTransactions.length === 0 ? (
  <div className="text-center text-white py-6 ">
    ไม่มีรายการ
  </div>
) : (
  filteredTransactions.map((t) => {
    const isExpense = t.type === "expense";

    return (
      <div
        key={t.id}
        className="
          max-w-6xl mx-auto p-3 mb-2 rounded-lg
          flex items-center justify-between bg-cream
        "
      >
        {/* ซ้าย */}
        <div className="flex items-center gap-3">
          {t.type === "income" && (
            <Smiley size={32} weight="fill" className="text-green-700" />
          )}
          {t.type === "expense" && (
            <SmileySad size={32} weight="fill" className="text-red-700" />
          )}
          {t.type === "saving" && (
            <Heart size={32} weight="fill" color="#F3B0C3" />
          )}

          <div>
            <h3 className="font-medium">{t.title}</h3>
            <p className="text-sm text-gray-500">{t.date}</p>
          </div>
        </div>

        {/* ขวา */}
        <div className="flex items-center gap-3">
          <span
            className={`font-semibold ${
              isExpense ? "text-red-700" : "text-green-700"
            }`}
          >
            {isExpense ? "-" : "+"}
            {t.amount} ฿
          </span>

            <button
              onClick={() => {
                setDeleteId(t.id);
                setOpenConfirm(true);
              }}
              className="text-gray-400 hover:text-red"
            >
              <Trash size={18} />
            </button>
            {openConfirm && (
              <dialog className="modal modal-open">
                <div className="modal-box bg-red text-white">
                  <h3 className="font-bold text-lg">ยืนยันการลบ</h3>
                  <p className="py-4">
                    คุณแน่ใจหรือไม่ว่าต้องการลบรายการนี้?
                  </p>

                  <div className="modal-action">
                    <button
                      className="btn btn-error"
                      onClick={() => {
                        if (deleteId !== null) {
                          onDelete(deleteId);
                        }
                        setOpenConfirm(false);
                        setDeleteId(null);
                      }}
                    >
                      ลบ
                    </button>

                    <button
                      className="btn"
                      onClick={() => {
                        setOpenConfirm(false);
                        setDeleteId(null);
                      }}
                    >
                      ยกเลิก
                    </button>
                  </div>
                </div>
              </dialog>
            )}
        </div>
      </div>
    );
  })
)}

  </div>
</main>

        </div>
    )
}

export default List;