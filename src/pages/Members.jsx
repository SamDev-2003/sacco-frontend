import AddMember from "./AddMember.jsx";

export default function Members({ members, addMember, editMember, deleteMember }) {
  return (
    <div>
      <AddMember addMember={addMember} />

      <h2 className="text-2xl font-bold mt-6 mb-4">Members List</h2>
      <table className="min-w-full bg-white shadow rounded-xl">
        <thead>
          <tr className="bg-gray-100">
            <th className="py-2 px-4 text-left">#</th>
            <th className="py-2 px-4 text-left">Name</th>
            <th className="py-2 px-4 text-left">Email</th>
            <th className="py-2 px-4 text-left">Savings (RWF)</th>
            <th className="py-2 px-4 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {members.map((m) => (
            <tr key={m.id} className="border-b hover:bg-gray-50">
              <td className="py-2 px-4">{m.id}</td>
              <td className="py-2 px-4">{m.name}</td>
              <td className="py-2 px-4">{m.email}</td>
              <td className="py-2 px-4">{m.savings.toLocaleString()}</td>
              <td className="py-2 px-4 space-x-2">
                <button
                  onClick={() => editMember(m.id, { ...m, name: m.name + " Edited" })}
                  className="bg-yellow-400 text-white px-2 py-1 rounded hover:bg-yellow-500"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteMember(m.id)}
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
