// context/AuthContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [userData, setUserData] = useState(null);       // from profiles
  const [portfolio, setPortfolio] = useState([]);       // holdings
  const [portfolioValue, setPortfolioValue] = useState(0); // latest total
  const [loading, setLoading] = useState(true);

  // Check initial session and listen for changes
  useEffect(() => {
    let mounted = true;

    const getSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (mounted) setSession(data.session ?? null);
      setLoading(false);
    };
    getSession();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, authSession) => {
      if (mounted) setSession(authSession);
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  // ️Fetch all user-related data when logged in
  useEffect(() => {
    if (!session?.user) {
      setUserData(null);
      setPortfolio([]);
      setPortfolioValue(0);
      return;
    }

    const fetchAllData = async () => {
      try {
        const userId = session.user.id;

        // Fetch profile info
        const { data: profile, error: profileError } = await supabase
          .from("profiles")
          .select("id, display_name, xp, level, created_at, updated_at")
          .eq("id", userId)
          .single();

        if (profileError) throw profileError;
        setUserData(profile);

        // Fetch holdings
        const { data: holdings, error: holdingsError } = await supabase
          .from("portfolio_holdings")
          .select("symbol, quantity, avg_price")
          .eq("user_id", userId);

        if (holdingsError) throw holdingsError;
        setPortfolio(holdings || []);

        // Fetch latest total value from history
        const { data: history, error: historyError } = await supabase
          .from("portfolio_history")
          .select("total_value")
          .eq("user_id", userId)
          .order("created_at", { ascending: false })
          .limit(1)
          .single();

        if (historyError && historyError.code !== "PGRST116") throw historyError; // no rows is fine
        setPortfolioValue(history?.total_value ?? 0);
      } catch (err) {
        console.error("Error fetching user data:", err);
        setUserData(null);
        setPortfolio([]);
        setPortfolioValue(0);
      }
    };

    fetchAllData();
  }, [session]);

  // Expose everything via context
  return (
    <AuthContext.Provider
      value={{
        session,
        userData,
        portfolio,
        portfolioValue,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// 4️⃣ Custom hook
export const useAuth = () => useContext(AuthContext);
