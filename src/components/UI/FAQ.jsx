import React, {useState} from "react"

const FAQ = ({ curData, onToggle, isActive }) => {
  const { question, answer } = curData;
  

  return (
    <>
      <li>
        <div className="accordion-grid">
          <p className="accordion-question">{question}</p>
          <button onClick={onToggle} className={isActive ? "active-btn" : ""}>
            {isActive ? "Close" : "Show"}
          </button>
        </div>

        <p className="accordion-answer">{isActive && answer}</p>
      </li>
      ;
    </>
  );
};

export default FAQ