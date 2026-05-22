import React, { useState, useRef, useEffect } from "react";
import { Send, MessageSquare, Sparkles, User, HelpCircle, Star, ArrowRight } from "lucide-react";
import { faqQuestions, initialMessages, getBotResponse } from "../data/chatbotFaqs";

export default function ChatBot({ isOpen, setIsOpen }) {
  const [messages, setMessages] = useState(initialMessages);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    // 1. Append user message
    const userMsg = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");

    // 2. Trigger typing indicator
    setIsTyping(true);

    // 3. Simulate bot thinking and replying after 800ms
    setTimeout(() => {
      const response = getBotResponse(text);
      const botMsg = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: response.text,
        type: response.type,
        data: response.data,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 800);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSendMessage(inputValue);
    }
  };

  // Helper to render rating stars in bot's breed card
  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, idx) => (
      <Star
        key={idx}
        className={`inline-star ${idx < rating ? "filled" : "empty"}`}
        size={11}
        fill={idx < rating ? "currentColor" : "none"}
      />
    ));
  };

  return (
    <div className={`chatbot-container ${isOpen ? "chatbot-open" : "chatbot-closed"}`}>
      {/* Chatbot Header */}
      <div className="chatbot-header" onClick={() => setIsOpen(!isOpen)}>
        <div className="bot-info">
          <div className="bot-avatar">
            <Sparkles size={16} />
          </div>
          <div>
            <h4 className="bot-name">智能客服 - 小汪博士</h4>
            <span className="bot-status">
              <span className="status-dot"></span>
              線上答詢中
            </span>
          </div>
        </div>
        <button type="button" className="chat-toggle-btn-header">
          {isOpen ? "收合" : "展開對話"}
        </button>
      </div>

      {/* Chat Window */}
      {isOpen && (
        <>
          <div className="chatbot-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`message-row ${msg.sender === "bot" ? "bot-row" : "user-row"}`}>
                {msg.sender === "bot" && (
                  <div className="message-avatar bot-avatar-mini">
                    🎓
                  </div>
                )}
                <div className="message-bubble-wrapper">
                  <div className="message-bubble">
                    {/* Render Text */}
                    <div className="message-text">
                      {msg.text.split("\n").map((line, lIdx) => (
                        <p key={lIdx} style={{ margin: line ? "0 0 6px 0" : "0" }}>{line}</p>
                      ))}
                    </div>

                    {/* Render Custom Type: List (Forbidden food) */}
                    {msg.type === "list" && msg.data && (
                      <div className="custom-list-card">
                        {msg.data.map((item, idx) => (
                          <div key={idx} className="custom-list-item">
                            <div className="list-item-title">{item.title}</div>
                            <div className="list-item-desc">{item.desc}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Render Custom Type: Breed Summary Card */}
                    {msg.type === "breedCard" && msg.data && (
                      <div className="custom-breed-small-card">
                        <div className="small-card-header">
                          <span className="small-card-title">{msg.data.name}</span>
                          <span className="small-card-spec">{msg.data.spec}</span>
                        </div>
                        <div className="small-card-stats">
                          <div className="small-stat-row">
                            <span>活動: {renderStars(msg.data.stats.energy)}</span>
                            <span>友善: {renderStars(msg.data.stats.friendliness)}</span>
                          </div>
                          <div className="small-stat-row">
                            <span>美容: {renderStars(msg.data.stats.grooming)}</span>
                            <span>易訓: {renderStars(msg.data.stats.trainability)}</span>
                          </div>
                        </div>
                        <div className="small-card-footer">
                          💡 <strong>提醒：</strong>{msg.data.tip}
                        </div>
                      </div>
                    )}
                  </div>
                  <span className="message-time">{msg.timestamp}</span>
                </div>
                {msg.sender === "user" && (
                  <div className="message-avatar user-avatar-mini">
                    <User size={14} />
                  </div>
                )}
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="message-row bot-row">
                <div className="message-avatar bot-avatar-mini">🎓</div>
                <div className="message-bubble-wrapper">
                  <div className="message-bubble typing-bubble">
                    <div className="typing-indicator">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick FAQ Selector */}
          <div className="quick-faq-area">
            <div className="quick-faq-title">
              <HelpCircle size={12} />
              <span>點選問題快速提問：</span>
            </div>
            <div className="quick-faq-chips">
              {faqQuestions.map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="quick-faq-chip"
                  onClick={() => handleSendMessage(q)}
                >
                  {q}
                  <ArrowRight size={10} className="chip-arrow" />
                </button>
              ))}
            </div>
          </div>

          {/* Chat Input */}
          <div className="chatbot-input-area">
            <input
              type="text"
              className="chat-input"
              placeholder="輸入訊息..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
            />
            <button
              type="button"
              className="chat-send-btn"
              disabled={!inputValue.trim()}
              onClick={() => handleSendMessage(inputValue)}
            >
              <Send size={16} />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
