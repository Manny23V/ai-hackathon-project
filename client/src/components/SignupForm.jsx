import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function SignupForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

const [displayName, setDisplayName] = useState("");

async function handleSubmit(e) {
  e.preventDefault();
  setMessage("");
  if (password !== confirm) return setMessage("Passwords do not match");
  setLoading(true);

  // Sign up user
  const { data, error } = await supabase.auth.signUp({ email, password });

  if (error) {
    setMessage(error.message);
    setLoading(false);
    return;
  }

  // Insert profile row
  if (data.user) {
    const { error: profileError } = await supabase
      .from("profiles")
      .insert([
        { id: data.user.id, display_name: displayName || "New User" } // fallback display name
      ]);

    if (profileError) {
      setMessage("Account created, but failed to create profile: " + profileError.message);
      setLoading(false);
      return;
    }

    // assume data.user exists and profile was inserted
    const userId = data.user.id;

    // OPTIONAL: create a couple of starter holdings for dev/testing
    await supabase.from("portfolio_holdings").insert([
      { user_id: userId, symbol: "AAPL", quantity: 10, avg_price: 170.0 },
      { user_id: userId, symbol: "TSLA", quantity: 2, avg_price: 210.0 },
    ]);

    // OPTIONAL: create initial history snapshot
    const { data: holdings } = await supabase
      .from("portfolio_holdings")
      .select("quantity, avg_price")
      .eq("user_id", userId);

    const totalValue = holdings.reduce((sum, h) => sum + Number(h.quantity) * Number(h.avg_price), 0);

    await supabase.from("portfolio_history").insert([
      { user_id: userId, total_value: totalValue }
    ]);

  }

  setMessage("Check your email to confirm your account.");
  setLoading(false);
}


  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto p-8 rounded-2xl shadow-lg mt-10">
      <h2 className="text-3xl font-semibold text-white mb-6">Create Account</h2>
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
          <label className="block text-gray-300 mb-1 text-sm">Display Name</label>
          <input
            type="text"
            value={displayName}
            onChange={e => setDisplayName(e.target.value)}
            className="w-full p-3 rounded-lg bg-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Your username"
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

        <div>
          <label className="block text-gray-300 mb-1 text-sm">Confirm Password</label>
          <input
            type="password"
            value={confirm}
            onChange={e => setConfirm(e.target.value)}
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
          {loading ? "Creating..." : "Sign Up"}
        </button>

        {message && (
          <p className="text-center text-sm text-green-400 mt-3">{message}</p>
        )}
      </form>
    </div>
  );
}
