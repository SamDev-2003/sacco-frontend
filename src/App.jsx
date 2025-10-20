import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react"; // ✅ important
import Sidebar from "./components/Sidebar.jsx";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Members from "./pages/Members.jsx";
import Loans from "./pages/Loans.jsx";
import Reports from "./pages/Reports.jsx";
import "./styles.css"; // make sure this file exists

export default function App() {
  // Shared state
  const [members, setMembers] = useState([
    { id: 1, name: "John Doe", email: "john@example.com", savings: 50000 },
    { id: 2, name: "Jane Smith", email: "jane@example.com", savings: 32000 },
  ]);

  const [loans, setLoans] = useState([
    { id: 1, member: "John Doe", amount: 100000, status: "Approved" },
    { id: 2, member: "Jane Smith", amount: 80000, status: "Pending" },
  ]);

  // Member functions
  const addMember = (member) => setMembers([...members, member]);
  const deleteMember = (id) => setMembers(members.filter((m) => m.id !== id));

  // Loan functions
  const addLoan = (loan) => setLoans([...loans, loan]);
  const deleteLoan = (id) => setLoans(loans.filter((l) => l.id !== id));

  return (
    <Router>
      <div className="flex min-h-screen">
        <Sidebar />

        <div className="flex flex-col flex-1">
          <Navbar />

          <div className="flex-1 bg-gray-50 p-4">
            <Routes>
              <Route
                path="/"
                element={<Dashboard members={members} loans={loans} />}
              />
              <Route
                path="/members"
                element={
                  <Members
                    members={members}
                    addMember={addMember}
                    deleteMember={deleteMember}
                  />
                }
              />
              <Route
                path="/loans"
                element={
                  <Loans
                    loans={loans}
                    addLoan={addLoan}
                    deleteLoan={deleteLoan}
                  />
                }
              />
              <Route
                path="/reports"
                element={<Reports members={members} loans={loans} />}
              />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}
