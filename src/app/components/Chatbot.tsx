"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { useChat } from "@ai-sdk/react";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const { messages, input = "", handleInputChange, handleSubmit, isLoading } = useChat({
    api: "/api/chat",
  });
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 p-4 rounded-full btn-primary text-white shadow-lg transition-transform ${isOpen ? 'scale-0' : 'scale-100'} z-50`}
        aria-label="Open Chatbot"
      >
        <MessageCircle size={28} />
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-6 right-6 w-[350px] sm:w-[400px] h-[600px] max-h-[80vh] flex flex-col bg-[#1e293b] border border-[#334155] rounded-2xl shadow-2xl transition-all duration-300 transform origin-bottom-right z-50 ${
          isOpen ? "scale-100 opacity-100" : "scale-0 opacity-0 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#334155] bg-opacity-50 backdrop-blur-md rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white">
              <Bot size={20} />
            </div>
            <div>
              <h3 className="text-sm font-bold m-0 p-0 text-white leading-tight">Alex's Assistant</h3>
              <p className="text-xs text-[#94a3b8] m-0 p-0 leading-tight">Always online</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 text-[#94a3b8] hover:text-white transition-colors rounded-full hover:bg-[#334155]"
            aria-label="Close Chatbot"
          >
            <X size={20} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
          {messages.length === 0 && (
            <div className="text-center text-[#94a3b8] my-auto">
              <p className="text-sm mb-2">👋 Hi! I'm Alex's AI assistant.</p>
              <p className="text-xs">You can ask me about his experience, projects, or leave your contact details (email/phone) to get in touch!</p>
            </div>
          )}
          
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 max-w-[85%] ${
                message.role === "user" ? "self-end flex-row-reverse" : "self-start"
              }`}
            >
              <div className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center ${
                message.role === "user" ? "bg-[#334155]" : "bg-gradient-to-br from-primary to-accent"
              }`}>
                {message.role === "user" ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div
                className={`p-3 rounded-2xl text-sm ${
                  message.role === "user"
                    ? "bg-primary text-white rounded-tr-sm"
                    : "bg-[#334155] text-[#f8fafc] rounded-tl-sm"
                }`}
              >
                {message.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-3 max-w-[85%] self-start">
              <div className="w-8 h-8 shrink-0 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Bot size={16} />
              </div>
              <div className="p-4 rounded-2xl bg-[#334155] rounded-tl-sm flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-[#94a3b8] animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 rounded-full bg-[#94a3b8] animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 rounded-full bg-[#94a3b8] animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-[#334155] bg-[#0f172a] rounded-b-2xl">
          <div className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={handleInputChange}
              placeholder="Ask anything or leave contact info..."
              className="w-full bg-[#1e293b] text-white border border-[#334155] rounded-full py-3 pl-4 pr-12 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="absolute right-2 p-2 bg-primary text-white rounded-full hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send size={16} />
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
