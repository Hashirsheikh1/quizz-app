import React, { useState, useEffect } from "react";

const questionBank = [
  { question: "What does HTML stand for?", options: ["Hyper Text Markup Language","High Tech Modern Language","Hyper Transfer Markup Level","Home Tool Markup Language"], answer: 0 },
  { question: "Which CSS property controls text size?", options: ["font-style","text-size","font-size","text-style"], answer: 2 },
  { question: "Which JavaScript method selects an element?", options: ["getElementById()","querySelector()","Both A and B","selectElement()"], answer: 2 },
  { question: "Which is a JS framework?", options: ["React","Laravel","Django","Flask"], answer: 0 },
  { question: "Which tag is used for links?", options: ["<a>","<link>","<href>","<url>"], answer: 0 },
  { question: "What is Flexbox used for?", options: ["Layout","Animation","Database","Routing"], answer: 0 },
  { question: "Which property centers items in flex?", options: ["align-items","justify-content","Both","none"], answer: 2 },
  { question: "What is DOM?", options: ["Document Object Model","Data Object Model","Design Object Model","None"], answer: 0 },
  { question: "Which keyword declares a variable?", options: ["var","let","const","All"], answer: 3 },
  { question: "React uses which syntax?", options: ["JSX","HTML","XML","CSS"], answer: 0 },
  { question: "Which hook manages state?", options: ["useEffect","useState","useRef","useMemo"], answer: 1 },
  { question: "Which is NOT CSS unit?", options: ["px","em","kg","rem"], answer: 2 },
  { question: "Which tag is for images?", options: ["<img>","<pic>","<image>","<src>"], answer: 0 },
  { question: "Which is backend language?", options: ["Node.js","HTML","CSS","React"], answer: 0 },
  { question: "Which method converts JSON?", options: ["JSON.parse()","JSON.stringify()","Both","None"], answer: 2 },
  { question: "CSS stands for?", options: ["Cascading Style Sheets","Creative Style System","Color Style Sheet","None"], answer: 0 },
  { question: "Which event triggers click?", options: ["onClick","onHover","onChange","onFocus"], answer: 0 },
  { question: "Which is version control?", options: ["Git","Node","React","Figma"], answer: 0 },
  { question: "Which property changes background?", options: ["bg-color","background","color","fill"], answer: 1 },
  { question: "Which is frontend library?", options: ["React","Express","MongoDB","MySQL"], answer: 0 }
];

const shuffleArray = (array) => {
  return [...array].sort(() => Math.random() - 0.5);

};

export default function App() {

  const [questions, setQuestions] = useState([]);

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);

  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    const shuffled = shuffleArray(questionBank);
    setQuestions(shuffled.slice(0, 5)); 
    
  }, []);

  const handleAnswer = (index) => {
    if (index === questions[current].answer) {
      setScore(score + 1);
    }

    const next = current + 1;
    if (next < questions.length) {

      setCurrent(next);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    const shuffled = shuffleArray(questionBank);

    setQuestions(shuffled.slice(0, 5));
    setCurrent(0);
    setScore(0);
    setShowResult(false);
  };

  return (
    
    <div className="quiz-container">
      <div className="quiz-card">
        <h1>Web Dev Quiz</h1>

        {showResult ? (
          <div className="result">

            <h2>Your Score: {score} / {questions.length}</h2>
            <button className="btn" onClick={restartQuiz}>Restart</button>
          </div>
        ) : (
          questions.length > 0 && (
            <>
              <h3>Q{current + 1}. {questions[current].question}</h3>

              <div className="options">
                {questions[current].options.map((opt, i) => (
                  <button key={i} className="option" onClick={() => handleAnswer(i)}>
                    
                    {opt}
                  </button>
                ))}
              </div>
            </>
          )
        )}
      </div>
    </div>
  );
}

