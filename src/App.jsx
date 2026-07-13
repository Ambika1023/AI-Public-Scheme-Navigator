import { useState } from "react";
import { FaMoneyBillWave, FaCalendarAlt, FaArrowRight, FaTimes } from "react-icons/fa";

function App() {
  const [form, setForm] = useState({
    age: "",
    income: "",
    category: "",
    gender: "",
  });

  const [schemes, setSchemes] = useState([]);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const checkEligibility = () => {
    let eligible = [];
    const age = Number(form.age);
    const income = Number(form.income);

    if (age && income && age <= 25 && income <= 200000) {
      eligible.push({
        name: "National Scholarship Scheme",
        benefit: "₹50,000 per year",
        deadline: "31 March 2026",
      });
    }

    if (income && income <= 100000) {
      eligible.push({
        name: "Income Support Scheme",
        benefit: "₹10,000 financial aid",
        deadline: "Rolling",
      });
    }

    if (form.gender === "Female") {
      eligible.push({
        name: "Women Empowerment Scheme",
        benefit: "Free skill training + stipend",
        deadline: "15 April 2026",
      });
    }

    if (form.category === "SC" || form.category === "ST") {
      eligible.push({
        name: "Reserved Category Education Fund",
        benefit: "Tuition fee reimbursement",
        deadline: "30 May 2026",
      });
    }

    if (eligible.length === 0) {
      eligible.push({
        name: "No Matching Schemes",
        benefit: "Try adjusting details or check later.",
        deadline: "-",
      });
    }

    setSchemes(eligible);
  };

  const resetForm = () => {
    setForm({
      age: "",
      income: "",
      category: "",
      gender: "",
    });
    setSchemes([]);
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userText = input;
    setInput("");

    setMessages((prev) => [...prev, { sender: "user", text: userText }]);

    try {
      const response = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userText }),
      });

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: data.reply || "No response" },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "⚠ Backend not responding." },
      ]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-200 to-blue-300 flex overflow-hidden">

      {/* MAIN SECTION */}
      <div
        className={`transition-all duration-500 flex-1 flex justify-center items-center p-8 ${
          chatOpen ? "mr-96" : ""
        }`}
      >
        <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-3xl">

          <h1 className="text-3xl font-bold text-center text-indigo-700 mb-6">
            Public Scheme Eligibility Checker
          </h1>

          <div className="space-y-4 mb-6">
            <input
              type="number"
              name="age"
              value={form.age}
              onChange={handleChange}
              placeholder="Enter Age"
              className="w-full p-3 border rounded-lg"
            />

            <input
              type="number"
              name="income"
              value={form.income}
              onChange={handleChange}
              placeholder="Annual Income"
              className="w-full p-3 border rounded-lg"
            />

            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
            >
              <option value="">Select Category</option>
              <option>General</option>
              <option>OBC</option>
              <option>SC</option>
              <option>ST</option>
            </select>

            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
            >
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>

            <div className="flex gap-4">
              <button
                onClick={checkEligibility}
                className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition"
              >
                Check Eligibility
              </button>

              <button
                onClick={resetForm}
                className="w-full bg-gray-300 py-3 rounded-lg hover:bg-gray-400 transition"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="grid gap-6">
            {schemes.map((scheme, index) => (
              <div key={index} className="p-6 border rounded-xl shadow">
                <h2 className="text-xl font-bold text-indigo-700 mb-2">
                  {scheme.name}
                </h2>

                <div className="flex items-center gap-2 mb-2">
                  <FaMoneyBillWave />
                  {scheme.benefit}
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <FaCalendarAlt />
                  {scheme.deadline}
                </div>

                <button className="w-full bg-indigo-600 text-white py-2 rounded-lg">
                  Apply Now <FaArrowRight className="inline ml-2" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CHAT PANEL */}
      <div
        className={`fixed top-0 right-0 h-full w-96 bg-white shadow-2xl transform transition-transform duration-500 ${
          chatOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-4 border-b">
          <h3 className="text-xl font-bold text-indigo-700">
            AI Scheme Assistant
          </h3>
          <button onClick={() => setChatOpen(false)}>
            <FaTimes className="text-gray-600 text-lg" />
          </button>
        </div>

        <div className="flex flex-col h-[calc(100%-100px)] p-4">
          <div className="flex-1 overflow-y-auto space-y-2 mb-4">
            {messages.length === 0 && (
              <p className="text-gray-500">
                👋 Hello! How can I assist you today?
              </p>
            )}

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`p-2 rounded-lg ${
                  msg.sender === "user"
                    ? "bg-indigo-100 text-right"
                    : "bg-green-100 text-left"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about schemes..."
              className="flex-1 p-2 border rounded-lg"
            />
            <button
              onClick={sendMessage}
              className="bg-indigo-600 text-white px-4 rounded-lg"
            >
              Send
            </button>
          </div>
        </div>
      </div>

      {/* AI BUTTON (HIDDEN WHEN CHAT OPEN) */}
      {!chatOpen && (
        <button
          onClick={() => setChatOpen(true)}
          className="fixed bottom-6 right-6 bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:bg-indigo-700 transition"
        >
          🤖
        </button>
      )}
    </div>
  );
}

export default App;
