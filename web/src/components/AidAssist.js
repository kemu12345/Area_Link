"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AidAssist() {
  const [isOpen, setIsOpen] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm Aid Assist. How can I help you today?",
      sender: "bot"
    }
  ]);

  // Update initial message based on user role
  useEffect(() => {
    if (userRole) {
      setMessages([{
        id: 1,
        text: userRole === "ngo" 
          ? "Hello! I'm Aid Assist. I'm here to help you manage your campaigns, post impact updates, and maximize your NGO's impact on AidLink."
          : "Hello! I'm Aid Assist. I'm here to help you discover campaigns, make donations, and see the impact of your contributions on AidLink.",
        sender: "bot"
      }]);
    }
  }, [userRole]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  // Pre-built questions and answers for different user types
  const donorQA = [
    {
      question: "How do I make a donation?",
      answer: "Making a donation is easy! Browse campaigns on the home page, click on a campaign you'd like to support, choose your donation amount, and proceed with the payment. You can pay via Khalti, Stripe, or other available payment methods."
    },
    {
      question: "Are NGOs on this platform verified?",
      answer: "Yes! All NGOs on our platform are verified by our admin team. Look for the 'Verified' badge on campaign cards to ensure you're donating to legitimate organizations."
    },
    {
      question: "How can I track my donations?",
      answer: "You can track all your donations in your profile page. Your complete contribution history, including amounts, dates, and campaign details, is saved there for your reference."
    },
    {
      question: "What are impact stories?",
      answer: "Impact stories are updates posted by NGOs showing how your donations are making a real difference. They include photos, metrics like families helped, and personal stories of impact. You can view them in the Impact Stories section."
    },
    {
      question: "Is my payment information secure?",
      answer: "Absolutely! We use industry-standard encryption and secure payment gateways. Your payment information is processed securely and never stored on our servers."
    }
  ];

  const ngoQA = [
    {
      question: "How do I create an effective campaign?",
      answer: "To create an effective campaign: 1) Write a compelling title and description 2) Set a realistic fundraising goal 3) Add high-quality images 4) Include specific impact metrics 5) Share your campaign on social media 6) Provide regular updates to donors."
    },
    {
      question: "How do I post impact updates?",
      answer: "Go to the Impact section in your NGO dashboard, click 'Create Impact Post', upload photos showing your work, write a caption describing the impact, add metrics like families helped or amount raised, and post. Donors love seeing real impact!"
    },
    {
      question: "How do I receive donations?",
      answer: "Donations are automatically credited to your campaign. You can withdraw funds to your registered bank account once your campaign is complete and verified. Go to your dashboard to track donations and manage withdrawals."
    },
    {
      question: "What metrics should I include in impact posts?",
      answer: "Include specific metrics like: number of families helped, children educated, villagers served, amount raised, and number of donors. Photos showing actual work make your impact more compelling and build donor trust."
    },
    {
      question: "How can I increase campaign visibility?",
      answer: "Share your campaign on social media, post regular impact updates, respond to donor comments, use clear photos, tell compelling stories, and encourage supporters to share. Verified NGOs get more visibility on the platform."
    }
  ];

  useEffect(() => {
    // Detect user role from localStorage
    const userData = localStorage.getItem("user");
    if (userData) {
      const user = JSON.parse(userData);
      setUserRole(user.role);
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Get theme colors based on user role
  const getThemeColors = () => {
    if (userRole === "ngo") {
      return {
        primary: "green",
        primaryFrom: "from-green-600",
        primaryTo: "to-emerald-600",
        primaryBg: "bg-green-600",
        primaryHover: "hover:bg-green-700",
        primaryText: "text-green-600",
        primaryBorder: "border-green-600",
        primaryRing: "focus:ring-green-500",
        primaryFocus: "focus:border-green-500",
        lightBg: "bg-green-50",
        lightHover: "hover:bg-green-100",
        lightText: "text-green-700",
        lightBorder: "border-green-200",
        shadowColor: "hover:shadow-green-500/50"
      };
    } else if (userRole === "admin") {
      return {
        primary: "gray",
        primaryFrom: "from-gray-600",
        primaryTo: "to-gray-700",
        primaryBg: "bg-gray-600",
        primaryHover: "hover:bg-gray-700",
        primaryText: "text-gray-600",
        primaryBorder: "border-gray-600",
        primaryRing: "focus:ring-gray-500",
        primaryFocus: "focus:border-gray-500",
        lightBg: "bg-gray-700",
        lightHover: "hover:bg-gray-600",
        lightText: "text-gray-300",
        lightBorder: "border-gray-600",
        shadowColor: "hover:shadow-gray-500/50"
      };
    } else {
      return {
        primary: "blue",
        primaryFrom: "from-blue-600",
        primaryTo: "to-blue-700",
        primaryBg: "bg-blue-600",
        primaryHover: "hover:bg-blue-700",
        primaryText: "text-blue-600",
        primaryBorder: "border-blue-600",
        primaryRing: "focus:ring-blue-500",
        primaryFocus: "focus:border-blue-500",
        lightBg: "bg-blue-50",
        lightHover: "hover:bg-blue-100",
        lightText: "text-blue-700",
        lightBorder: "border-blue-200",
        shadowColor: "hover:shadow-blue-500/50"
      };
    }
  };

  const theme = getThemeColors();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleQuickQuestion = (qa) => {
    const userMessage = {
      id: messages.length + 1,
      text: qa.question,
      sender: "user"
    };

    const botMessage = {
      id: messages.length + 2,
      text: qa.answer,
      sender: "bot"
    };

    setMessages(prev => [...prev, userMessage, botMessage]);
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: input,
      sender: "user"
    };

    setMessages([...messages, userMessage]);
    setInput("");

    // Simulate bot response for custom questions
    setTimeout(() => {
      const botResponses = [
        "Thank you for your question! I'm here to help you navigate AidLink. You can browse campaigns, make donations, or view impact stories.",
        "For more specific assistance, please check our help center or contact our support team.",
        "Is there anything specific about AidLink you'd like to know more about?",
        "I'm here to help! Feel free to ask any questions about using the platform."
      ];
      
      const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
      
      const botMessage = {
        id: messages.length + 2,
        text: randomResponse,
        sender: "bot"
      };

      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  return (
    <>
      {/* Chat Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-r ${theme.primaryFrom} ${theme.primaryTo} text-white rounded-full shadow-2xl flex items-center justify-center z-50 ${theme.shadowColor} transition-all`}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 right-8 w-96 h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 border border-gray-200"
          >
            {/* Header */}
            <div className={`bg-gradient-to-r ${theme.primaryFrom} ${theme.primaryTo} text-white p-4 rounded-t-2xl flex items-center justify-between`}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div>
                  <div className="font-semibold">Aid Assist</div>
                  <div className="text-xs opacity-90">Online</div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 flex items-center justify-center hover:bg-white/20 rounded-full transition"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                      message.sender === "user"
                        ? `${theme.primaryBg} text-white`
                        : "bg-gray-100 text-gray-900"
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                </div>
              ))}
              
              {/* Quick Questions Section */}
              {userRole && (
                <div className="mt-4">
                  <p className="text-xs text-gray-500 mb-2">Quick Questions:</p>
                  <div className="space-y-2">
                    {(userRole === "ngo" ? ngoQA : donorQA).map((qa, index) => (
                      <button
                        key={index}
                        onClick={() => handleQuickQuestion(qa)}
                        className={`w-full text-left text-xs ${theme.lightBg} ${theme.lightHover} ${theme.lightText} rounded-lg px-3 py-2 transition-colors border ${theme.lightBorder}`}
                      >
                        {qa.question}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Type your message..."
                  className={`flex-1 rounded-lg border-2 border-gray-200 px-4 py-2 text-gray-900 placeholder:text-gray-400 ${theme.primaryRing} ${theme.primaryFocus} outline-none transition bg-white`}
                />
                <button
                  onClick={handleSend}
                  className={`px-4 py-2 ${theme.primaryBg} text-white rounded-lg ${theme.primaryHover} transition`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

