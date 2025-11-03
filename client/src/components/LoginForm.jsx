import { useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error){
      setMessage(error.message);
    }else{
      setMessage("Signed in successfully!");
    }
    setLoading(false);
    if(data.session){
      navigate("/");
    }
  }

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto p-8 rounded-2xl shadow-lg mt-10">
      <h2 className="text-3xl font-semibold text-white mb-6">Login</h2>
      <form onSubmit={handleSubmit} className="w-full space-y-5">

        <div>
          <label className="block text-gray-300 mb-1 text-sm">Email</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full p-3 rounded-lg bg-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="you@example.com"
            required
          />
        </div>

        <div>
          <label className="block text-gray-300 mb-1 text-sm">Password</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full p-3 rounded-lg bg-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="••••••••"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 mt-2 rounded-lg bg-green-600 hover:bg-green-700 transition-colors text-white font-semibold"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>

        <div className="flex justify-start">
          <Link to="/forgotpass" className="text-slate-400 block mt-4 text-sm">Forgot Password?</Link>
        </div>

        {message && (
          <p className="text-center text-sm text-green-400 mt-3">{message}</p>
        )}
      </form>
    </div>
  );
}
