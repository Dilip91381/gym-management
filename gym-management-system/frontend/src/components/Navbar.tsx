
import { Dumbbell, LogOut, UserCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="flex items-center gap-3">
        <div className="logo-icon">
          <Dumbbell size={23} />
        </div>
        <span className="text-xl font-bold">
          FIT<span className="text-lime">ZONE</span>
        </span>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold">{user?.name}</p>
          <p className="text-xs text-gray-400 capitalize">
            {user?.role}
          </p>
        </div>

        <UserCircle size={28} className="text-lime" />

        <button
          onClick={handleLogout}
          className="logout-button"
          title="Logout"
        >
          <LogOut size={18} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}
