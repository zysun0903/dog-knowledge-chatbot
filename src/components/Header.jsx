import React from "react";
import { PawPrint, Sparkles, BookOpen } from "lucide-react";

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-container">
        <div className="logo-section">
          <div className="logo-badge">
            <PawPrint className="logo-icon" size={24} />
          </div>
          <div>
            <h1 className="logo-title">汪汪智庫</h1>
            <p className="logo-subtitle">BarkIntellect</p>
          </div>
        </div>

        <nav className="header-nav">
          <a href="#breeds" className="nav-link active">
            <BookOpen size={16} />
            品種百科
          </a>
          <a href="#faq" className="nav-link">
            常見問答
          </a>
          <div className="premium-badge">
            <Sparkles size={14} />
            <span>智能 AI 客服</span>
          </div>
        </nav>
      </div>

      <div className="hero-banner">
        <div className="hero-content">
          <span className="hero-tag">🐾 全方位的狗狗照護與知識中心</span>
          <h2 className="hero-title">探索狗狗的奇妙世界</h2>
          <p className="hero-desc">
            在這裡，我們提供最專業、最完整的狗狗品種資訊與日常飼養建議。
            右側配有由「小汪博士」主持的智能客服聊天機器人，隨時解答您對愛犬的任何疑問！
          </p>
        </div>
      </div>
    </header>
  );
}
