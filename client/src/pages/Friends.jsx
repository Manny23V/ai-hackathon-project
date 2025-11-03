export default function Friends({ friends }) {
    return (
        <section className="text-white mx-auto max-w-5xl p-6 space-y-6">
            {/* Page header */}
            <h2>Chat with friends, check what they are doing and more!</h2>
            <header className="flex justify-between items-center">
                <h1 className="text-3xl font-semibold drop-shadow-sm">Friends</h1>
                <button className="bg-gradient-to-r from-green-700 to-green-500 hover:from-green-600 hover:to-green-400 px-4 py-2 rounded-md text-sm font-medium shadow-md transition-all duration-200">
                    Add Friend
                </button>
            </header>

            {/* Friends list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {friends?.length > 0 ? (
                    friends.map((friend, idx) => (
                        <article
                            key={idx}
                            className="bg-gradient-to-br from-slate-900 via-slate-800 to-green-900 p-4 rounded-2xl shadow-lg shadow-green-900/20 hover:shadow-green-700/30 transition-all duration-300 flex flex-col items-center text-center"
                        >
                            <img
                                src={friend.avatar}
                                alt={friend.name}
                                className="w-20 h-20 rounded-full mb-4 border-2 border-green-500 shadow-sm"
                            />
                            <p className="font-semibold text-lg">{friend.name}</p>
                            <p className="text-gray-400 text-sm mb-3">{friend.username}</p>
                            <div className="flex gap-2">
                                <button className="bg-gradient-to-r from-green-700 to-green-500 hover:from-green-600 hover:to-green-400 px-3 py-1 rounded-md text-sm font-medium shadow-md transition-all duration-200">
                                    Message
                                </button>
                                <button className="bg-gradient-to-r from-slate-700 to-slate-600 hover:from-slate-600 hover:to-slate-500 px-3 py-1 rounded-md text-sm font-medium shadow-md transition-all duration-200">
                                    Remove
                                </button>
                            </div>
                        </article>
                    ))
                ) : (
                    <p className="text-gray-400 col-span-full text-center">You have no friends yet.</p>
                )}
            </div>
        </section>
    );
}
