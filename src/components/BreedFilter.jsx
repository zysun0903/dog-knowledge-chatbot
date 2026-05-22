import React from "react";
import { Search, Filter, RefreshCw } from "lucide-react";

export default function BreedFilter({
  searchQuery,
  setSearchQuery,
  selectedSize,
  setSelectedSize,
  selectedTrait,
  setSelectedTrait,
  resetFilters
}) {
  const sizes = [
    { value: "all", label: "全部體型" },
    { value: "small", label: "小型犬" },
    { value: "medium", label: "中型犬" },
    { value: "large", label: "大型犬" }
  ];

  const traits = [
    { value: "all", label: "全部性格" },
    { value: "聰明", label: "極聰明" },
    { value: "溫順", label: "溫順親人" },
    { value: "獨立", label: "獨立貓性" },
    { value: "活潑", label: "活潑好動" }
  ];

  return (
    <div className="filter-panel">
      <div className="search-box-wrapper">
        <Search className="search-icon" size={18} />
        <input
          type="text"
          className="search-input"
          placeholder="搜尋品種，例如：柴犬、黃金獵犬..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="filters-row">
        <div className="filter-group">
          <label className="filter-label">
            <Filter size={14} />
            <span>體型</span>
          </label>
          <div className="filter-chips">
            {sizes.map((s) => (
              <button
                key={s.value}
                type="button"
                className={`filter-chip ${selectedSize === s.value ? "active" : ""}`}
                onClick={() => setSelectedSize(s.value)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <label className="filter-label">
            <Filter size={14} />
            <span>特質</span>
          </label>
          <div className="filter-chips">
            {traits.map((t) => (
              <button
                key={t.value}
                type="button"
                className={`filter-chip ${selectedTrait === t.value ? "active" : ""}`}
                onClick={() => setSelectedTrait(t.value)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {(searchQuery || selectedSize !== "all" || selectedTrait !== "all") && (
          <button type="button" className="reset-btn" onClick={resetFilters}>
            <RefreshCw size={14} />
            <span>重設</span>
          </button>
        )}
      </div>
    </div>
  );
}
