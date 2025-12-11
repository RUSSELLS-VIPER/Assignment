import React, { useState } from "react";

export default function QuizApp() {
    const questions = [
        {
            question: "What is React?",
            options: ["Library", "Framework", "Language", "Database"],
            answer: "Library",
        },
        {
            question: "Which hook manages state?",
            options: ["useEffect", "useState", "useRef", "useMemo"],
            answer: "useState",
        },
        {
            question: "Who developed React?",
            options: ["Google", "Apple", "Facebook", "Microsoft"],
            answer: "Facebook",
        },
    ];

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedOption, setSelectedOption] = useState("");
    const [score, setScore] = useState(0);
    const [isFinished, setIsFinished] = useState(false);

    const handleNext = () => {
        if (selectedOption === questions[currentQuestion].answer) {
            setScore(score + 1);
        }

        setSelectedOption("");

        if (currentQuestion + 1 < questions.length) {
            setCurrentQuestion(currentQuestion + 1);
        } else {
            setIsFinished(true);
        }
    };

    return (
        <div style={{ width: "500px", margin: "40px auto", textAlign: "center" }}>
            <h2>Quiz App</h2>

            {isFinished ? (
                <div>
                    <h3>Quiz Finished!</h3>
                    <h2>Your Score: {score} / {questions.length}</h2>
                </div>
            ) : (
                <div>
                    <h3>Q{currentQuestion + 1}. {questions[currentQuestion].question}</h3>

                    {questions[currentQuestion].options.map((opt, i) => (
                        <button
                            key={i}
                            onClick={() => setSelectedOption(opt)}
                            style={{
                                padding: "10px",
                                margin: "5px",
                                width: "100%",
                                background: selectedOption === opt ? "#cce5ff" : "#f4f4f4",
                            }}
                        >
                            {opt}
                        </button>
                    ))}

                    <button
                        onClick={handleNext}
                        disabled={selectedOption === ""}
                        style={{
                            marginTop: "15px",
                            padding: "10px 20px",
                            cursor: selectedOption ? "pointer" : "not-allowed",
                        }}
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
}
