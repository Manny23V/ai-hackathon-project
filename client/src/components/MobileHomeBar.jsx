import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { BriefcaseIcon, TrophyIcon, NumberedListIcon, PencilIcon, BeakerIcon, CurrencyDollarIcon, CreditCardIcon, EllipsisVerticalIcon, UserIcon } from '@heroicons/react/24/solid';
import Friends from "../pages/Friends";

export default function MobileHomeBar() {
  const location = useLocation();
  const [showMore, setShowMore] = useState(false);

  const mainLinks = [
    { to: "/", icon: <BriefcaseIcon className="w-6 h-6" />, label: "Portfolio" },
    { to: "/challenges", icon: <TrophyIcon className="w-6 h-6" />, label: "Challenges" },
    { to: "/leaderboard", icon: <NumberedListIcon className="w-6 h-6" />, label: "Leaderboard" },
  ];

  const moreLinks = [
    { to: "/quizzes", icon: <PencilIcon className="w-5 h-5" />, label: "Learn" },
    { to: "/assistant", icon: <BeakerIcon className="w-5 h-5" />, label: "AI Goals" },
    { to: "/savings", icon: <CurrencyDollarIcon className="w-5 h-5" />, label: "Savings" },
    { to: "/friends", label: "Friends", icon: <UserIcon className="w-5 h-5" /> },
    { href: "https://www.capitalone.com/", icon: <CreditCardIcon className="w-5 h-5" />, label: "Capital One", external: true },
  ];

  return (
    <>
      {/* Bottom Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900 via-slate-800 to-slate-900 shadow-lg border-t border-slate-700 sm:hidden z-50">
        <ul className="flex justify-around items-center py-2">
          {mainLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={`flex flex-col items-center text-xs font-medium transition-all duration-200
                  ${location.pathname === link.to ? "text-green-400" : "text-slate-400 hover:text-green-400"}
                `}
              >
                {link.icon}
                <span>{link.label}</span>
              </Link>
            </li>
          ))}

          {/* Three dots menu */}
          <li>
            <button
              onClick={() => setShowMore(!showMore)}
              className="flex flex-col items-center text-slate-400 hover:text-green-400 text-xs font-medium"
            >
              <EllipsisVerticalIcon className="w-6 h-6" />
              <span>More</span>
            </button>
          </li>
        </ul>
      </nav>

      {/* Slide-up / pop-up menu */}
      {showMore && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setShowMore(false)}
        >
          <div
            className="absolute bottom-14 left-1/2 -translate-x-1/2 w-11/12 bg-slate-800 rounded-t-xl p-4 shadow-lg flex flex-col gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            {moreLinks.map((link) =>
              link.external ? (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-md text-slate-300 hover:bg-green-600 hover:text-black transition-all duration-200"
                >
                  {link.icon}
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setShowMore(false)}
                  className={`flex items-center gap-3 p-3 rounded-md text-slate-300 transition-all duration-200 ${
                    location.pathname === link.to ? "bg-green-600 text-black" : "hover:bg-green-600 hover:text-black"
                  }`}
                >
                  {link.icon}
                  {link.label}
                </Link>
              )
            )}
          </div>
        </div>
      )}
    </>
  );
}
