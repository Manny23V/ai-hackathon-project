import { useState, useRef, useEffect } from "react";

export default function AIChat() {
  const [messages, setMessages] = useState([
    { type: "ai", text: "Hello! I'm your AI goals assistant. How can I help you today?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Scroll to bottom when new messages appear
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Handle sending message
  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input;
    setInput("");
    setMessages((prev) => [...prev, { type: "user", text: userMessage }]);
    setLoading(true);

    try {
      // Prepare history for multi-turn
      const history = messages
        .filter((m) => m.type === "user" || m.type === "ai")
        .map((m) => ({
          role: m.type === "user" ? "user" : "assistant",
          content: m.text,
        }));

      // Call your backend
      const response = await fetch("/api/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage, history }),
      });

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        { type: "ai", text: data.reply || "Sorry, I couldn’t generate a response." },
      ]);
    } catch (err) {
      console.error("Error fetching AI reply:", err);
      setMessages((prev) => [
        ...prev,
        { type: "ai", text: "Oops! Something went wrong. Try again later." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col p-4 text-white h-full">
      {/* Header */}
      <div className="mb-4 p-4 bg-gradient-to-r from-green-900 via-slate-900 to-slate-800 rounded-xl shadow-md flex justify-between items-center">
        <h1 className="text-2xl font-bold">AI Goals Assistant</h1>
        <p className="text-sm text-slate-400 max-w-xs">
          💡 All advice is a suggestion; not professional financial advice.
        </p>
      </div>

      {/* Chat Window */}
      <div className="flex-1 overflow-y-auto mb-4 p-4 bg-slate-900/70 rounded-xl shadow-inner flex flex-col gap-4">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`max-w-[75%] p-3 rounded-lg shadow-md ${
              msg.type === "user"
                ? "self-end bg-green-700 text-white"
                : "self-start bg-slate-800 text-gray-300"
            }`}
          >
            {msg.text}
          </div>
        ))}
        {loading && (
          <div className="self-start max-w-[75%] p-3 rounded-lg shadow-md bg-slate-800 text-gray-300 animate-pulse">
            Typing...
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Ask about stocks, portfolio, or savings..."
          className="flex-1 p-3 bg-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-white"
        />
        <button
          onClick={handleSend}
          disabled={loading}
          className="bg-green-600 px-5 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all duration-200 disabled:opacity-50"
        >
          Send
        </button>
      </div>
    </div>
  );
}
