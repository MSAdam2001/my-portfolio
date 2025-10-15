import { useState } from "react";
import "./FAQ.css";

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "Brand Design & Direction",
      answer: "Lorem ipsum dolor sit amet...",
    },
    {
      question: "UI/UX Design",
      answer: "Our design team helps clients...",
    },
    {
      question: "Web Development",
      answer: "We build fast, responsive websites...",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <section className="faq-section">
      <h2>Frequently Asked Questions</h2>
      <p>Our design team helps clients achieve their goals...</p>

      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className={`faq-item ${activeIndex === index ? "active" : ""}`}
          >
            <button
              type="button"
              onClick={() => toggleFAQ(index)}
              className="faq-question"
            >
              {faq.question}
              <span className="faq-icon">{activeIndex === index ? "−" : "+"}</span>
            </button>
            {activeIndex === index && (
              <div className="faq-answer">{faq.answer}</div>
            )}
          </div>
        ))}
      </div>

      <button className="contact-btn">Contact Me — it's free</button>
    </section>
  );
}

export default FAQ;
