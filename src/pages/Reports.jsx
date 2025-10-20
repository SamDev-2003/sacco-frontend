import { useState } from "react";
import LoanApplication from "./LoanApplication.jsx";

export default function Loans() {
  const [loans, setLoans] = useState([
    { id: 1, member: "John Doe", amount: 100000, status: "Approved" },
    { id: 2, member: "Jane Smith", amount: 80000, status: "Pending" },
  ]);

  const addLoan = (loan) => {
    setLoans([...loans, loan]);
  };

  return (
    <div>
      {/* Loan Application Form */}
      <LoanApplication addLoan={addLoan} />

      {/* Loans Table */}
      <h2 className="text-2xl font-bold mt-6 mb-4">Loans List</h2>
      <table className="min-w-full bg-white shadow rounded-xl">
        <thead>
          <tr className="bg-gray-100">
            <th className="py-2 px-4 text-left">#</th>
            <th className="py-2 px-4 text-left">Member</th>
            <th className="py-2 px-4 text-left">Amount (RWF)</th>
            <th className="py-2 px-4 text-left">Status</th>
          </tr>
        </thead>
        <tbody>
          {loans.map((l) => (
            <tr key={l.id} className="border-b hover:bg-gray-50">
              <td className="py-2 px-4">{l.id}</td>
              <td className="py-2 px-4">{l.member}</td>
              <td className="py-2 px-4">{l.amount.toLocaleString()}</td>
              <td
                className={`py-2 px-4 ${
                  l.status === "Approved" ? "text-green-600" : "text-yellow-600"
                }`}
              >
                {l.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
