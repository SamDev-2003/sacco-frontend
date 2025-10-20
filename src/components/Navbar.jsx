export default function Navbar() {
  return (
    <div className="navbar shadow-sm">
      <h1 className="text-lg font-semibold">Welcome, Admin</h1>
      <button className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700 transition">
        Logout
      </button>
    </div>
  );
}
