import { useState } from "react";

export default function AddMember({ addMember }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [savings, setSavings] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !savings) return;

    const newMember = {
      id: Date.now(), // simple unique id
      name,
      email,
      savings: parseFloat(savings),
    };

    addMember(newMember);

    // Clear form
    setName("");
    setEmail("");
    setSavings("");
  };

  return (
    <div className="main-content">
      <h1 className="text-2xl font-bold mb-4">Add New Member</h1>
      <form className="bg-white p-6 rounded-xl shadow-md max-w-md" onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block font-semibold mb-1">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border p-2 rounded"
            placeholder="Enter member name"
          />
        </div>

        <div className="mb-4">
          <label className="block font-semibold mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border p-2 rounded"
            placeholder="Enter member email"
          />
        </div>

        <div className="mb-4">
          <label className="block font-semibold mb-1">Savings (RWF)</label>
          <input
            type="number"
            value={savings}
            onChange={(e) => setSavings(e.target.value)}
            className="w-full border p-2 rounded"
            placeholder="Enter savings amount"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Add Member
        </button>
      </form>
    </div>
  );
}
