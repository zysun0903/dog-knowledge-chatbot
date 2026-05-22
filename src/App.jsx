import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import BreedFilter from "./components/BreedFilter";
import BreedCard from "./components/BreedCard";
import FAQSection from "./components/FAQSection";
import ChatBot from "./components/ChatBot";
import { breedsData } from "./data/breedsData";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSize, setSelectedSize] = useState("all");
  const [selectedTrait, setSelectedTrait] = useState("all");
  const [isChatOpen, setIsChatOpen] = useState(true);

  // Set chatbot collapsed by default on mobile screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsChatOpen(false);
      } else {
        setIsChatOpen(true);
      }
    };
    
    // Call once on mount
    handleResize();
    
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedSize("all");
    setSelectedTrait("all");
  };

  // Filter breeds logic
  const filteredBreeds = breedsData.filter((breed) => {
    const matchesSearch =
      breed.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      breed.engName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      breed.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSize = selectedSize === "all" || breed.size === selectedSize;
    
    const matchesTrait = selectedTrait === "all" || breed.character.includes(selectedTrait);

    return matchesSearch && matchesSize && matchesTrait;
  });

  return (
    <div className="app-wrapper">
      {/* 1. Header & Navigation */}
      <Header />

      {/* 2. Main Content Grid */}
      <main className="app-container">
        <div className="main-layout">
          {/* Left Column: Explorer & FAQs */}
          <div className="content-left">
            {/* Explorer Section */}
            <section id="breeds" className="explorer-section" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <div className="breeds-header">
                <h3 className="breeds-title">🐕 探索狗狗百科</h3>
                <span className="breeds-count">已篩選出 {filteredBreeds.length} 種狗狗</span>
              </div>

              {/* Filters Panel */}
              <BreedFilter
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedSize={selectedSize}
                setSelectedSize={setSelectedSize}
                selectedTrait={selectedTrait}
                setSelectedTrait={setSelectedTrait}
                resetFilters={resetFilters}
              />

              {/* Breeds List Grid */}
              <div className="breeds-grid">
                {filteredBreeds.length > 0 ? (
                  filteredBreeds.map((breed) => (
                    <BreedCard key={breed.id} breed={breed} />
                  ))
                ) : (
                  <div className="no-results-card">
                    <span className="no-results-emoji">😢</span>
                    <h4 className="no-results-title">找不到相符的狗狗</h4>
                    <p className="no-results-desc">試著調整搜尋字詞或篩選條件，或是問問右側的小汪博士喔！</p>
                  </div>
                )}
              </div>
            </section>

            {/* Standard FAQs Section */}
            <FAQSection />
          </div>

          {/* Right Column: Chatbot (Sticky Desk / Collapsed Float Mob) */}
          <div className="content-right">
            <ChatBot isOpen={isChatOpen} setIsOpen={setIsChatOpen} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <p className="footer-text">🐾 汪汪智庫 BarkIntellect — 給狗狗最好的愛與關懷</p>
        <p className="footer-credit">© 2026 狗狗知識網站客服聊天機器人. Powered by React + Vite.</p>
      </footer>
    </div>
  );
}
