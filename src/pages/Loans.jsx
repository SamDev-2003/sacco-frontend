import LoanApplication from "./LoanApplication.jsx";

export default function Loans({ loans, addLoan, editLoan, deleteLoan }) {
  return (
    <div>
      <LoanApplication addLoan={addLoan} />

      <h2 className="text-2xl font-bold mt-6 mb-4">Loans List</h2>
      <table className="min-w-full bg-white shadow rounded-xl">
        <thead>
          <tr className="bg-gray-100">
            <th className="py-2 px-4 text-left">#</th>
            <th className="py-2 px-4 text-left">Member</th>
            <th className="py-2 px-4 text-left">Amount (RWF)</th>
            <th className="py-2 px-4 text-left">Status</th>
            <th className="py-2 px-4 text-left">Actions</th>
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
              <td className="py-2 px-4 space-x-2">
                <button
                  onClick={() => editLoan(l.id, { ...l, status: "Approved" })}
                  className="bg-yellow-400 text-white px-2 py-1 rounded hover:bg-yellow-500"
                >
                  Approve
                </button>
                <button
                  onClick={() => deleteLoan(l.id)}
                  className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
