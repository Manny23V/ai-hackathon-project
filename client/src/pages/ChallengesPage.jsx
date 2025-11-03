import { useState, useEffect } from "react";

export default function ChallengesPage() {
  const [xp, setXp] = useState(0);
  const [dailyCompleted, setDailyCompleted] = useState([]);
  const [weeklyCompleted, setWeeklyCompleted] = useState([]);

  // Original challenges
  const challenges = [
    { id: "buyFirstStock", title: "Buy your first stock", xp: 80 },
    { id: "depositPoints", title: "Deposit points into your portfolio", xp: 80 },
    { id: "winFirstChallenge", title: "Win your first challenge", xp: 80 },
    { id: "referFriend", title: "Refer a friend", xp: 80 },
  ];

  const achievements = [
    { title: "First Stock Purchased", date: "2025-10-20" },
    { title: "1000 XP Earned", date: "2025-10-22" },
    { title: "Referral Bonus", date: "2025-10-23" },
  ];

  // Daily & weekly challenges
  const dailyChallenges = [
    { id: "simulateChange", label: "Simulate market change", reward: 20 },
  ];
  const weeklyChallenges = [
    { id: "weeklyInvestor", label: "Invest in any stock this week", reward: 100 },
    { id: "weeklyGrowth", label: "Grow portfolio by $500", reward: 120 },
  ];

  // Complete a challenge
  const completeChallenge = (id, type, reward) => {
    if (type === "main" && !dailyCompleted.includes(id)) {
      setDailyCompleted((prev) => [...prev, id]);
      setXp((prev) => prev + reward);
    }
    if (type === "daily" && !dailyCompleted.includes(id)) {
      setDailyCompleted((prev) => [...prev, id]);
      setXp((prev) => prev + reward);
    }
    if (type === "weekly" && !weeklyCompleted.includes(id)) {
      setWeeklyCompleted((prev) => [...prev, id]);
      setXp((prev) => prev + reward);
    }
  };

  // Daily reset at midnight
  useEffect(() => {
    const now = new Date();
    const msUntilMidnight =
      new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime() -
      now.getTime();
    const timer = setTimeout(() => setDailyCompleted([]), msUntilMidnight);
    return () => clearTimeout(timer);
  }, [dailyCompleted]);

  // Weekly reset on Sunday
  useEffect(() => {
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday
    const msUntilSunday =
      new Date(now.getFullYear(), now.getMonth(), now.getDate() + (7 - day)).getTime() -
      now.getTime();
    const timer = setTimeout(() => setWeeklyCompleted([]), msUntilSunday);
    return () => clearTimeout(timer);
  }, [weeklyCompleted]);

  const renderChallenges = (list, completed, type = "main") =>
    list.map((c) => (
      <li
        key={c.id}
        className={`flex justify-between items-center p-5 bg-slate-800 shadow-lg hover:bg-gradient-to-r hover:from-green-800 hover:to-slate-900 transition-all duration-200 cursor-pointer ${
          completed.includes(c.id) ? "bg-green-900" : ""
        }`}
      >
        <p className="font-medium">{c.label || c.title}</p>
        <div className="flex gap-2 items-center">
          <span className="text-green-400 font-bold">{c.reward || c.xp} XP</span>
          {!completed.includes(c.id) && (
            <button
              onClick={() => completeChallenge(c.id, type, c.reward || c.xp)}
              className="border border-green-400 text-green-400 px-3 py-1 rounded hover:bg-green-400 hover:text-black transition-all duration-200 text-sm"
            >
              Complete
            </button>
          )}
        </div>
      </li>
    ));


  return (
    <div className="text-white px-6 py-6 max-w-4xl mx-auto">
      <title>Financial Guru | Challenges & Achievements</title>

      {/* Challenges Header */}
      <div className="mb-6 p-6 bg-gradient-to-r from-green-900 to-slate-900 shadow-md">
        <p className="font-bold text-2xl mb-2">Challenges</p>
        <p className="text-slate-300 text-sm">
          Completing these challenges will help you grow your money
        </p>
      </div>

      {/* Main Challenges List */}
      <ul className="flex flex-col gap-4 mb-8">
        {renderChallenges(challenges, dailyCompleted, "main")}
      </ul>

      {/* Daily Challenges */}
      {dailyChallenges.length > 0 && (
        <>
          <div className="mb-4 p-6 bg-gradient-to-r from-green-900 to-slate-900 shadow-md">
            <p className="font-bold text-2xl mb-2">Daily Challenges</p>
            <p className="text-slate-300 text-sm">
              Complete these today for extra XP!
            </p>
          </div>
          <ul className="flex flex-col gap-4 mb-8">
            {renderChallenges(dailyChallenges, dailyCompleted, "daily")}
          </ul>
        </>
      )}

      {/* Weekly Challenges */}
      {weeklyChallenges.length > 0 && (
        <>
          <div className="mb-4 p-6 bg-gradient-to-r from-green-900 to-slate-900 shadow-md">
            <p className="font-bold text-2xl mb-2">Weekly Challenges</p>
            <p className="text-slate-300 text-sm">
              Complete these before the week ends!
            </p>
          </div>
          <ul className="flex flex-col gap-4 mb-8">
            {renderChallenges(weeklyChallenges, weeklyCompleted, "weekly")}
          </ul>
        </>
      )}

      {/* Achievements Header */}
      <div className="mb-4 p-6 bg-gradient-to-r from-green-900 to-slate-900 shadow-md">
        <p className="font-bold text-2xl mb-2">Achievements</p>
        <p className="text-slate-300 text-sm">
          Your unlocked achievements and milestones
        </p>
      </div>

      {/* Achievements List */}
      <ul className="flex flex-col gap-4 mb-6">
        {achievements.map((achieve, idx) => (
          <li
            key={idx}
            className="flex justify-between items-center p-5 bg-slate-800 shadow-lg hover:bg-gradient-to-r hover:from-green-800 hover:to-slate-900 transition-all duration-200 cursor-pointer"
          >
            <p className="font-medium">{achieve.title}</p>
            <span className="text-gray-400 text-sm">{achieve.date}</span>
          </li>
        ))}
      </ul>

      {/* Total XP */}
      <p className="text-white font-medium mt-3 text-lg">Total XP: {xp}</p>
    </div>
  );
}
