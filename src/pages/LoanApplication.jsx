import { useState } from "react";

export default function LoanApplication({ addLoan }) {
  const [memberName, setMemberName] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState("Pending");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!memberName || !amount) return;

    const newLoan = {
      id: Date.now(),
      member: memberName,
      amount: parseFloat(amount),
      status,
    };

    addLoan(newLoan);

    // Clear form
    setMemberName("");
    setAmount("");
    setStatus("Pending");
  };

  return (
    <div className="main-content mb-6">
      <h1 className="text-2xl font-bold mb-4">Loan Application</h1>
      <form className="bg-white p-6 rounded-xl shadow-md max-w-md" onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block font-semibold mb-1">Member Name</label>
          <input
            type="text"
            value={memberName}
            onChange={(e) => setMemberName(e.target.value)}
            className="w-full border p-2 rounded"
            placeholder="Enter member name"
          />
        </div>

        <div className="mb-4">
          <label className="block font-semibold mb-1">Loan Amount (RWF)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full border p-2 rounded"
            placeholder="Enter loan amount"
          />
        </div>

        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
        >
          Submit Loan
        </button>
      </form>
    </div>
  );
}
