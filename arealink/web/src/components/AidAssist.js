"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AidAssist() {
  const [isOpen, setIsOpen] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm Area Link Assist. How can I help you today?",
      sender: "bot"
    }
  ]);

  // Update initial message based on user role
  useEffect(() => {
    if (userRole) {
      setMessages([{
        id: 1,
        text: userRole === "ngo" 
          ? "Hello! I'm Area Link Assist. I'm here to help you manage your campaigns, post impact updates, and maximize your NGO's impact on Area Link."
          : "Hello! I'm Area Link Assist. I'm here to help you discover campaigns, make donations, and see the impact of your contributions on Area Link.",
        sender: "bot"
      }]);
    }
  }, [userRole]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showQuickQuestions, setShowQuickQuestions] = useState(true);
  const messagesEndRef = useRef(null);

  // Pre-built questions and answers for different user types
  const donorQA = [
    {
      question: "How do I make a donation?",
      answer: "Browse the home page to find a cause you care about. Click 'Donate Now', select your amount, and choose your preferred payment method—we support Khalti for local payments and Stripe for international contributions."
    },
    {
      question: "Are the NGOs on this platform legitimate?",
      answer: "Absolutely. Every NGO on Area Link undergoes a rigorous manual verification process by our Admin team, which includes a review of their official PAN registration and legal documents before they are allowed to post campaigns."
    },
    {
      question: "How can I see where my money goes?",
      answer: "Visit the 'Stories of Impact' section in the navbar. NGOs post real-time updates with field photos and specific metrics (like families helped or supplies delivered) so you can track the direct results of your donation."
    },
    {
      question: "Can I get a record of my donations?",
      answer: "Yes. Your Donor Profile maintains a secure, complete history of every contribution you've made. You can view this at any time to see your total impact across all supported missions."
    },
    {
      question: "How do I contact support?",
      answer: "For any technical issues or formal inquiries, you can reach out to our team directly at teamaidlink@gmail.com. We typically respond within 24 hours."
    }
  ];

  const ngoQA = [
    {
      question: "Why is campaign deletion restricted?",
      answer: "To maintain financial transparency and audit integrity, any campaign that has received 'Completed' donations is locked in the system. This ensures that the financial history of our donors remains permanent and traceable."
    },
    {
      question: "How do I report back to my donors?",
      answer: "Go to the 'Impact' section in your dashboard. By posting 'Stories of Impact' with field photos and specific metrics (like families helped), you provide the transparency donors need to continue supporting your mission."
    },
    {
      question: "Can I adjust my campaign goal or details?",
      answer: "Yes. You can modify your title, description, and fundraising goal at any time through the 'Manage Campaigns' interface. The updates will be reflected instantly for all potential donors."
    },
    {
      question: "How do I engage with donor comments?",
      answer: "When a donor leaves a comment on your Impact Story, you can reply directly to them. This creates a meaningful connection and shows your organization's active commitment to the cause."
    },
    {
      question: "How do I update our organization's branding?",
      answer: "You can update your NGO's display picture and organization details in the 'Profile' section. Keeping your profile professional helps build trust with new donors visiting your campaigns."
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
      id: Date.now(),
      text: qa.question,
      sender: "user"
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);
    setShowQuickQuestions(false); // Hide questions to make room for answer

    // Staggered response for professional feel and readability
    setTimeout(() => {
      const botMessage = {
        id: Date.now() + 1,
        text: qa.answer,
        sender: "bot"
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 800);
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
    setIsTyping(true);

    // Simulate bot response for custom questions
    setTimeout(() => {
      const botResponses = [
        "Thank you for your question! I'm here to help you navigate Area Link. You can browse campaigns, make donations, or view impact stories.",
        "For more specific assistance, please check our help center or contact our support team.",
        "Is there anything specific about Area Link you'd like to know more about?",
        "I'm here to help! Feel free to ask any questions about using the platform."
      ];
      
      const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
      
      const botMessage = {
        id: Date.now() + 2,
        text: randomResponse,
        sender: "bot"
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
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
                  <div className="font-semibold">Area Link Assist</div>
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
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
              <style jsx>{`
                .scrollbar-hide::-webkit-scrollbar {
                  display: none;
                }
              `}</style>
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
              
              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 rounded-2xl px-4 py-3 flex gap-1">
                    <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                    <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                    <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                  </div>
                </div>
              )}
              
              {/* Quick Questions Section — only show when focused */}
              <AnimatePresence>
                {userRole && showQuickQuestions && (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    className="mt-4"
                  >
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3 ml-1">Suggested Questions</p>
                    <div className="space-y-2 pb-2">
                      {(userRole === "ngo" ? ngoQA : donorQA).map((qa, index) => (
                        <button
                          key={index}
                          onClick={() => handleQuickQuestion(qa)}
                          className={`w-full text-left text-xs ${theme.lightBg} ${theme.lightHover} ${theme.lightText} rounded-xl px-4 py-3 transition-all border ${theme.lightBorder} font-semibold shadow-sm hover:translate-x-1`}
                        >
                          {qa.question}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              
              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t border-gray-100 bg-gray-50/50 rounded-b-2xl">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onFocus={() => {
                    setShowQuickQuestions(true);
                    setTimeout(scrollToBottom, 250); // Increased delay for all 5 to render
                  }}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Click for questions..."
                  className={`flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 ${theme.primaryRing} ${theme.primaryFocus} outline-none transition bg-white shadow-inner`}
                />
                <button
                  onClick={handleSend}
                  className={`px-4 py-3 ${theme.primaryBg} text-white rounded-xl ${theme.primaryHover} transition shadow-lg flex items-center justify-center`}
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
