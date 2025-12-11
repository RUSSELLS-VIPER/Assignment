import React, { useState } from "react";

export default function FAQ() {
    const [activeIndex, setActiveIndex] = useState(null);

    const faqs = [
        { question: "What is React?", answer: "React is a JavaScript library for building UIs." },
        { question: "What is a component?", answer: "A component is a reusable UI block." },
        { question: "What is state?", answer: "State is data that controls component rendering." }
    ];

    const handleToggle = (index) => {
        setActiveIndex(index === activeIndex ? null : index);
    };

    return (
        <div style={{ width: "500px", margin: "40px auto" }}>
            <h2>FAQ / Accordion</h2>

            {faqs.map((item, index) => (
                <div key={index} style={{ marginBottom: "10px", border: "1px solid #ccc", borderRadius: "5px" }}>

                    <div
                        onClick={() => handleToggle(index)}
                        style={{
                            padding: "10px",
                            cursor: "pointer",
                            background: "#f4f4f4",
                            fontWeight: "bold"
                        }}
                    >
                        {item.question}
                    </div>

                    {activeIndex === index && (
                        <div style={{ padding: "10px", background: "white" }}>
                            {item.answer}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}
