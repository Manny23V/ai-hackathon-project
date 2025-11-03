export default function QuizzesPage() {
  const quizzes = [
    { title: "Daily Quiz!", xp: 100 },
    { title: "Basic Savings Techniques", xp: 50 },
    { title: "Introduction To Stocks", xp: 50 },
  ];

  const articles = [
    { title: "Capital One Tech Blog" },
    { title: "AI and Finance" },
  ];

  return (
    <div className="text-white px-6 py-6">
      <title>Financial Guru | Quizzes </title>
      {/* Quizzes Header */}
      <div className="mb-6 p-6 bg-gradient-to-r from-green-900 to-slate-900 shadow-md">
        <p className="font-bold text-2xl mb-2">Quizzes</p>
        <p className="text-slate-300 text-sm">Take a moment to learn with these quizzes. Complete daily quizzes to earn points!</p>
      </div>

      {/* Quizzes List */}
      <ul className="flex flex-col gap-4">
        {quizzes.map((quiz, idx) => (
          <li
            key={idx}
            className="flex justify-between items-center p-5 bg-slate-800 shadow-lg hover:bg-gradient-to-r hover:from-green-800 hover:to-slate-900 transition-all duration-200 cursor-pointer"
          >
            <p className="font-medium">{quiz.title}</p>
            <span className="text-green-400 font-bold">{quiz.xp} XP</span>
          </li>
        ))}
      </ul>

      {/* Articles Header */}
      <div className="mt-8 mb-4 p-6 bg-gradient-to-r from-green-900 to-slate-900 shadow-md">
        <p className="font-bold text-2xl mb-2">Articles</p>
        <p className="text-slate-300 text-sm">Learn even more with these articles</p>
      </div>

      {/* Articles List */}
      <ul className="flex flex-col gap-4">
        {articles.map((article, idx) => (
          <li
            key={idx}
            className="flex items-center p-5 bg-slate-800 shadow-lg hover:bg-gradient-to-r hover:from-green-800 hover:to-slate-900 transition-all duration-200 cursor-pointer"
          >
            <p className="font-medium">{article.title}</p>
          </li>
        ))}
      </ul>

    </div>
  );
}
