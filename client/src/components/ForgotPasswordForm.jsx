import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const redirectUrl = `${window.location.origin}/reset-password`; // must match dev server
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: redirectUrl,
      });

      if (error) setMessage(error.message);
      else
        setMessage(
          "Password reset email sent! Click the link from this device/browser."
        );
    } catch {
      setMessage("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto p-8 rounded-2xl shadow-lg mt-10">
      <h2 className="text-3xl font-semibold text-white mb-6">Reset Password</h2>
      <form onSubmit={handleSubmit} className="w-full space-y-5">
        <div>
          <label className="block text-gray-300 mb-1 text-sm">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded-lg bg-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="you@example.com"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 mt-2 rounded-lg bg-green-600 hover:bg-green-700 transition-colors text-white font-semibold"
        >
          {loading ? "Sending..." : "Send Reset Link"}
        </button>

        {message && <p className="text-center text-sm text-green-400 mt-3">{message}</p>}
      </form>
    </div>
  );
}
