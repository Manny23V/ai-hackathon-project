import { useState, useEffect } from "react";
import { supabase } from "../lib/supabaseClient";
import { useNavigate } from "react-router-dom";

export default function ResetPasswordForm() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [accessToken, setAccessToken] = useState(null);
  const navigate = useNavigate();

  // parse token once on mount
  useEffect(() => {
    const hash = window.location.hash;
    const params = new URLSearchParams(hash.replace("#", ""));
    setAccessToken(params.get("access_token"));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    if (!accessToken) {
      setMessage("Invalid or missing token.");
      return;
    }

    if (password !== confirm) {
      setMessage("Passwords do not match.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.updateUser({ password }, { accessToken });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    setMessage("Password updated successfully! Redirecting to login...");
    setTimeout(() => navigate("/login"), 2000);
  }

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto p-8 rounded-2xl shadow-lg mt-10">
      <h2 className="text-3xl font-semibold text-white mb-6">Set New Password</h2>
      <form onSubmit={handleSubmit} className="w-full space-y-5">
        <div>
          <label className="block text-gray-300 mb-1 text-sm">New Password</label>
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
          {loading ? "Updating..." : "Update Password"}
        </button>

        {message && <p className="text-center text-sm text-green-400 mt-3">{message}</p>}
      </form>
    </div>
  );
}
