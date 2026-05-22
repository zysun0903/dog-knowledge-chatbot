import React, { useState } from "react";
import { Star, ShieldAlert, Award, Footprints } from "lucide-react";

export default function BreedCard({ breed }) {
  const [showTips, setShowTips] = useState(false);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, idx) => (
      <Star
        key={idx}
        className={`stat-star ${idx < rating ? "filled" : "empty"}`}
        size={14}
        fill={idx < rating ? "currentColor" : "none"}
      />
    ));
  };

  const statLabels = {
    energy: "活動量需求",
    friendliness: "友善親和力",
    grooming: "日常美容度",
    trainability: "容易訓練度"
  };

  return (
    <div className={`breed-card bg-gradient-to-br ${breed.bgColor || "from-white to-gray-50"}`}>
      <div className="breed-card-header">
        <div className="breed-image-wrapper">
          <img src={breed.image} alt={breed.name} className="breed-image" loading="lazy" />
          <span className="breed-size-badge">
            {breed.size === "small" && "小型犬"}
            {breed.size === "medium" && "中型犬"}
            {breed.size === "large" && "大型犬"}
          </span>
        </div>
      </div>

      <div className="breed-card-body">
        <div className="breed-title-section">
          <div>
            <h4 className="breed-name">{breed.name}</h4>
            <span className="breed-eng-name">{breed.engName}</span>
          </div>
          <div className="breed-origin" style={{ borderColor: breed.accentColor, color: breed.accentColor }}>
            {breed.specs.origin}
          </div>
        </div>

        <p className="breed-description">{breed.description}</p>

        <div className="character-tags">
          {breed.character.map((char) => (
            <span key={char} className="char-tag" style={{ color: breed.accentColor, backgroundColor: `${breed.accentColor}10` }}>
              #{char}
            </span>
          ))}
        </div>

        {/* Specs Table */}
        <div className="specs-grid">
          <div className="spec-item">
            <span className="spec-label">標準體重</span>
            <span className="spec-value">{breed.specs.weight}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">平均壽命</span>
            <span className="spec-value">{breed.specs.lifeSpan}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">智商評級</span>
            <span className="spec-value">{breed.specs.intellectual}</span>
          </div>
        </div>

        {/* Core Stats Progress */}
        <div className="stats-section">
          <h5 className="stats-title">核心維度指數</h5>
          <div className="stats-list">
            {Object.entries(breed.stats).map(([key, rating]) => (
              <div key={key} className="stat-row">
                <span className="stat-name">{statLabels[key]}</span>
                <div className="stat-stars-wrapper">
                  <div className="stars-flex">{renderStars(rating)}</div>
                  <span className="stat-score-text">{rating}/5</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Expand Care Tips */}
        <div className="care-tips-toggle">
          <button
            type="button"
            className="toggle-tips-btn"
            style={{ backgroundColor: breed.accentColor, color: "#fff" }}
            onClick={() => setShowTips(!showTips)}
          >
            {showTips ? "收起照護秘笈 ▲" : "開啟照護秘笈 ▼"}
          </button>
        </div>

        {showTips && (
          <div className="care-tips-panel">
            <div className="tip-block">
              <h6 className="tip-block-title">
                <Award size={14} className="tip-icon" />
                <span>飲食與保健建議</span>
              </h6>
              <p className="tip-block-desc">{breed.careTips.diet}</p>
            </div>

            <div className="tip-block">
              <h6 className="tip-block-title">
                <Footprints size={14} className="tip-icon" />
                <span>運動與活動需求</span>
              </h6>
              <p className="tip-block-desc">{breed.careTips.exercise}</p>
            </div>

            <div className="tip-block">
              <h6 className="tip-block-title">
                <ShieldAlert size={14} className="tip-icon" />
                <span>毛髮與美容整理</span>
              </h6>
              <p className="tip-block-desc">{breed.careTips.grooming}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
