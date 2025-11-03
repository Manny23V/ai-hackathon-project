import { Link, useLocation } from "react-router-dom";
import { BriefcaseIcon, BeakerIcon, TrophyIcon, NumberedListIcon, PencilIcon, CurrencyDollarIcon, CreditCardIcon, UserIcon } from '@heroicons/react/24/solid';

export default function Sidebar() {
  const location = useLocation(); // to highlight active link

  const links = [
    { to: "/", label: "Portfolio", icon: <BriefcaseIcon className="w-5 h-5" /> },
    { to: "/quizzes", label: "Learn", icon: <PencilIcon className="w-5 h-5" /> },
    { to: "/challenges", label: "Challenges", icon: <TrophyIcon className="w-5 h-5" /> },
    { to: "/leaderboard", label: "Leaderboard", icon: <NumberedListIcon className="w-5 h-5" /> },
    { to: "/assistant", label: "AI Goals Assistant", icon: <BeakerIcon className="w-5 h-5" /> },
    { to: "/savings", label: "Savings", icon: <CurrencyDollarIcon className="w-5 h-5" /> },
    { to: "/friends", label: "Friends", icon: <UserIcon className="w-5 h-5" /> },
  ];

  return (
    <nav className="min-h-screen w-64 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white shadow-lg p-4 flex flex-col rounded-r-2xl">
      <ul className="flex flex-col gap-2 mt-6">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`flex items-center gap-3 p-3 rounded-md font-medium text-sm transition-all duration-200
              ${location.pathname === link.to ? "bg-green-600 shadow-md" : "hover:bg-slate-700/70"}
            `}
          >
            {link.icon}
            {link.label}
          </Link>
        ))}

        <a
          href="https://www.capitalone.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 p-3 rounded-md text-sm font-medium hover:bg-slate-700/70 transition-all duration-200"
        >
          <CreditCardIcon className="w-5 h-5" />
          Capital One
        </a>
      </ul>
    </nav>
  );
}
