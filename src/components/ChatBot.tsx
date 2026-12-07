"use client";

import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { sanitizeInput, rateLimiter, escapeHtml } from "@/lib/utils";
import { 
  generateResponse, 
  WELCOME_MESSAGE, 
  QUICK_REPLIES, 
  type QuickReply 
} from "@/lib/chatbot-responses";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

// Rate limit config
const RATE_LIMIT_MAX = 10; // 10 messages
const RATE_LIMIT_WINDOW = 60000; // per minute

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [rateLimitHit, setRateLimitHit] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize messages on client side only
  useEffect(() => {
    if (!isInitialized) {
      setMessages([
        {
          id: "welcome-1",
          text: WELCOME_MESSAGE,
          sender: "bot",
          timestamp: new Date(),
        },
      ]);
      setIsInitialized(true);
    }
  }, [isInitialized]);

  // Auto-scroll to bottom
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Add bot message
  const addBotMessage = useCallback((text: string) => {
    const botMessage: Message = {
      id: `bot-${Date.now()}`,
      text: escapeHtml(text),
      sender: "bot",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, botMessage]);
  }, []);

  // Handle send message
  const handleSend = useCallback(async (text?: string) => {
    const messageText = (text || inputValue).trim();
    
    // Validation
    if (!messageText) return;
    if (messageText.length > 500) {
      addBotMessage("Pesan terlalu panjang. Maksimal 500 karakter.");
      return;
    }

    // Rate limiting
    if (!rateLimiter.check("chatbot", RATE_LIMIT_MAX, RATE_LIMIT_WINDOW)) {
      if (!rateLimitHit) {
        setRateLimitHit(true);
        addBotMessage(
          "Anda telah mencapai batas pesan. Silakan tunggu sebentar atau hubungi kami langsung di WhatsApp: +62 812-3456-7890"
        );
        setTimeout(() => setRateLimitHit(false), RATE_LIMIT_WINDOW);
      }
      return;
    }

    // Sanitize and add user message
    const sanitized = sanitizeInput(messageText);
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      text: escapeHtml(sanitized),
      sender: "user",
      timestamp: new Date(),
    };
    
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate bot thinking delay
    await new Promise(resolve => setTimeout(resolve, 800));

    try {
      const botResponse = generateResponse(sanitized);
      addBotMessage(botResponse);
    } catch (error) {
      console.error("ChatBot error:", error);
      addBotMessage(
        "Maaf, terjadi kesalahan. Silakan coba lagi atau hubungi kami langsung."
      );
    } finally {
      setIsTyping(false);
    }
  }, [inputValue, addBotMessage, rateLimitHit]);

  // Handle quick reply
  const handleQuickReply = useCallback((reply: QuickReply) => {
    handleSend(reply.text);
  }, [handleSend]);

  // Handle form submit
  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    handleSend();
  }, [handleSend]);

  // Handle input change with validation
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value.length <= 500) {
      setInputValue(value);
    }
  }, []);

  // Memoize quick replies to prevent re-renders
  const quickRepliesElements = useMemo(() => (
    <div className="p-3 border-t border-white/10 bg-black/30">
      <p className="text-xs text-gray-400 mb-2 uppercase tracking-wide">
        Quick Replies:
      </p>
      <div className="grid grid-cols-2 gap-2">
        {QUICK_REPLIES.map((reply) => (
          <button
            key={reply.id}
            onClick={() => handleQuickReply(reply)}
            disabled={isTyping || rateLimitHit}
            className="text-xs bg-gray-800 hover:bg-blue-600 text-gray-300 hover:text-white px-3 py-2 rounded-md transition border border-white/10 hover:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label={`Quick reply: ${reply.text}`}
          >
            {reply.text}
          </button>
        ))}
      </div>
    </div>
  ), [handleQuickReply, isTyping, rateLimitHit]);

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-gradient-to-br from-blue-500 to-blue-700 text-white p-4 rounded-full shadow-2xl hover:shadow-blue-500/50 hover:scale-110 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        aria-label={isOpen ? "Close chat" : "Open chat"}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ) : (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
            />
          </svg>
        )}
        {/* Notification badge */}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
            1
          </span>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div 
          className="fixed bottom-24 right-6 z-50 w-96 max-w-[calc(100vw-3rem)] h-[600px] max-h-[calc(100vh-8rem)] bg-gradient-to-b from-gray-900 to-black border border-white/20 rounded-lg shadow-2xl flex flex-col overflow-hidden animate-fadeIn"
          role="dialog"
          aria-label="Chat assistant"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-bold text-xl">R</span>
              </div>
              <div>
                <h3 className="font-bold text-white">RentalMobil Assistant</h3>
                <p className="text-xs text-blue-100">Online • Fast response</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20 p-2 rounded-full transition focus:outline-none focus:ring-2 focus:ring-white"
              aria-label="Close chat"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4" role="log" aria-live="polite">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    message.sender === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-800 text-gray-100 border border-white/10"
                  }`}
                >
                  <p 
                    className="text-sm whitespace-pre-line leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: message.text }}
                  />
                  <span className="text-xs opacity-70 mt-1 block">
                    {message.timestamp.toLocaleTimeString("id-ID", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>
            ))}
            
            {/* Typing indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-800 border border-white/10 rounded-lg p-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
                    <span
                      className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></span>
                    <span
                      className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"
                      style={{ animationDelay: "0.4s" }}
                    ></span>
                  </div>
                </div>
              </div>
            )}
            
            {/* Rate limit warning */}
            {rateLimitHit && (
              <div className="flex justify-center">
                <div className="bg-red-900/20 border border-red-500/30 text-red-400 text-xs px-3 py-2 rounded-lg">
                  Rate limit reached. Please wait.
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          {quickRepliesElements}

          {/* Input */}
          <div className="p-4 border-t border-white/10 bg-black/50">
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                placeholder="Ketik pesan Anda..."
                disabled={isTyping || rateLimitHit}
                maxLength={500}
                className="flex-1 bg-gray-800 text-white px-4 py-3 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 border border-white/10 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Message input"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isTyping || rateLimitHit}
                className="bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label="Send message"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              </button>
            </form>
            <div className="text-xs text-gray-500 mt-1 text-right">
              {inputValue.length}/500
            </div>
          </div>
        </div>
      )}
    </>
  );
}
