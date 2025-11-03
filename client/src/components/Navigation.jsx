import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { signOut } from "../lib/auth";

export default function Navigation() {
  const { session } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate("/login");
  };

  return (
    <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-green-950 text-white shadow-lg shadow-green-900/30 px-6 py-4 flex justify-between items-center rounded-b-2xl">
      
      {/* Logo / Brand */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Financial <span className="text-green-400">Guru</span>
        </h1>
        <p className="text-slate-300 text-sm mt-0.5">by Banking Inc.</p>
      </div>

      {/* Actions */}
      <div className="flex gap-4 items-center">
        <button className="bg-slate-800/60 hover:bg-slate-700/70 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 shadow-sm">
          {`${1400}`} XP Points
        </button>

        {session ? (
          <button
            onClick={handleSignOut}
            className="bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 px-4 py-2 rounded-md text-sm font-medium shadow-md transition-all duration-200"
          >
            Sign Out
          </button>
        ) : (
          <>
            <Link
              to="signup"
              className="bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 px-4 py-2 rounded-md text-sm font-medium shadow-md transition-all duration-200"
            >
              Sign Up
            </Link>
            <Link
              to="login"
              className="bg-gradient-to-r from-slate-700 to-slate-600 hover:from-slate-600 hover:to-slate-500 px-4 py-2 rounded-md text-sm font-medium shadow-md transition-all duration-200"
            >
              Log In
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
