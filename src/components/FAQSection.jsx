import React, { useState } from "react";
import { HelpCircle, ChevronDown, ChevronUp } from "lucide-react";

export default function FAQSection() {
  const faqs = [
    {
      question: "🍎 狗狗可以吃水果嗎？有哪些是安全的？",
      answer: "可以，但要挑選！安全的水果包括：蘋果（需去核去籽）、香蕉（熱量高需適量）、藍莓（富含抗氧化物）、西瓜（需去籽去皮，消暑聖品）。絕對不可吃的水果包括：葡萄、櫻桃（果核含有氰化物）、酪梨。"
    },
    {
      question: "🌡️ 如何判斷狗狗生病了？有哪些警訊？",
      answer: "常見的警訊包括：精神突然萎靡不振、食慾廢絕（連續兩餐不吃）、飲水量突然暴增或暴減、頻繁嘔吐或腹瀉、走路姿勢異常、或是體溫異常（狗的正常體溫約 37.5℃ - 39℃）。若出現這些症狀，應盡速就醫。"
    },
    {
      question: "🥣 成犬和幼犬一天該餵幾餐？",
      answer: "• 幼犬（3個月以下）：一天 4 餐，此時胃容量小需少量多餐。\n• 幼犬（3-6個月）：一天 3 餐。\n• 成犬（1歲以上）：一天 2 餐（早晚各一餐）即可。\n定時定量餵食能建立規律的排便習慣，也有利於腸胃健康。"
    },
    {
      question: "🧹 換毛季如何保持家裡整潔？",
      answer: "換毛期最有效的方法是「每天深度梳毛」，在毛髮掉落地面之前就將廢毛移除。推薦使用防飛毛排梳或針梳，搭配吸塵器、除毛刷，並定期幫狗狗洗澡以加速廢毛脫落。此外，補充適量卵磷脂能讓新毛髮更健康、減少乾枯斷裂。"
    }
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="faq-section">
      <div className="section-title-wrapper">
        <HelpCircle size={22} className="section-title-icon" />
        <h3 className="section-title">養狗日常必知常見問答</h3>
      </div>
      <div className="faq-list">
        {faqs.map((faq, index) => {
          const isOpen = activeIndex === index;
          return (
            <div key={index} className={`faq-item ${isOpen ? "open" : ""}`}>
              <button className="faq-trigger" onClick={() => toggleFaq(index)}>
                <span className="faq-question">{faq.question}</span>
                {isOpen ? (
                  <ChevronUp className="faq-icon" size={18} />
                ) : (
                  <ChevronDown className="faq-icon" size={18} />
                )}
              </button>
              <div className="faq-content">
                <div className="faq-answer-inner">
                  {faq.answer.split("\n").map((line, lIdx) => (
                    <p key={lIdx}>{line}</p>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
