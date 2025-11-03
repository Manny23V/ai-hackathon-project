import { TrophyIcon } from '@heroicons/react/24/solid';
import { useAuth } from '../context/AuthContext';

export default function Leaderboard() {
  const { userData, portfolioValue } = useAuth();

  // Top leaderboard (static for now)
  const leaderboard = [
    { rank: 1, name: "Joseph Fierro", value: 109000 },
    { rank: 2, name: "Eduardo04", value: 107000 },
    { rank: 3, name: "Max", value: 100000 },
    { rank: 4, name: "Kevin_Awsome", value: 95500 },
    { rank: 5, name: "Gael23", value: 90000 },
  ];

  // Add logged-in user at the bottom with a fake rank
  const userRank = leaderboard.length + 1;
  if (userData) {
    leaderboard.push({
      rank: userRank,
      name: userData.display_name ?? "You",
      value: portfolioValue ?? 0,
    });
  }

  const getStarColor = (rank) => {
    switch (rank) {
      case 1:
        return "text-yellow-400"; // gold
      case 2:
        return "text-gray-400"; // silver
      case 3:
        return "text-amber-700"; // bronze
      default:
        return "text-transparent"; // no star
    }
  };

  return (
    <div className="text-white px-6 py-6">
      <title>Financial Guru | Leaderboard</title>
      <div className="mb-6 p-6 bg-gradient-to-r from-green-900 to-slate-900 shadow-md rounded-md">
        <p className="text-2xl font-bold">Leaderboard</p>
        <p className="text-gray-300">Our Top players this week</p>
      </div>

      <ul className="flex flex-col gap-4">
        {leaderboard.map((user) => (
          <li
            key={user.rank}
            className={`flex justify-between items-center p-5 text-md outline-slate-600 shadow-lg bg-slate-800 hover:bg-slate-700/70 transition-all duration-200 cursor-pointer rounded-md ${
              userData?.display_name === user.name ? "border border-green-400" : ""
            }`}
          >
            <div className="flex gap-3 items-center">
              <TrophyIcon className={`w-5 h-5 ${getStarColor(user.rank)}`} />
              <span className="font-bold">{user.rank}</span>
              <span>{user.name}</span>
            </div>
            <span className="font-bold text-green-400">
              ${user.value.toLocaleString()}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
