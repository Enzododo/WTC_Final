import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { IconWallet } from "./Icons";

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  // Not signed in yet -> we're on the login page, no nav needed
  if (!currentUser) return null;

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <IconWallet size={22} />
        Finance Tracker
      </div>
      <div className="navbar-links">
        <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
          Dashboard
        </NavLink>
        <NavLink to="/transactions" className={({ isActive }) => (isActive ? "active" : "")}>
          Transactions
        </NavLink>
      </div>
      <div className="navbar-user">
        <span>{currentUser.email}</span>
        <button onClick={handleLogout}>Sign out</button>
      </div>
    </nav>
  );
}
