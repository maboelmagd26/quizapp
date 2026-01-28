import React, { useState } from "react";
import "./App.css";
import ProgressBar from "./Progress";
import Confetti from "./Confetti";

function App() {
  let [finalResult, setFinalResult] = useState(false);
  let [score, setScore] = useState(0);
  let [currentQuestion, setCurrentQuestion] = useState(0);
  let [selectedOption, setSelectedOption] = useState(null);

  //array of questions objects
  const questions = [
    {
      text: "What is the capital of America?",
      options: [
        { id: 0, text: "New York City", isCorrect: false },
        { id: 1, text: "Boston", isCorrect: false },
        { id: 2, text: "Miami", isCorrect: false },
        { id: 3, text: "Washington DC", isCorrect: true },
      ],
    },
    {
      text: "What year was the Constitution of America written?",
      options: [
        { id: 0, text: "1787", isCorrect: true },
        { id: 1, text: "1776", isCorrect: false },
        { id: 2, text: "1774", isCorrect: false },
        { id: 3, text: "1826", isCorrect: false },
      ],
    },
    {
      text: "Who was the second president of the US?",
      options: [
        { id: 0, text: "John Adams", isCorrect: true },
        { id: 1, text: "Paul Revere", isCorrect: false },
        { id: 2, text: "Thomas Jefferson", isCorrect: false },
        { id: 3, text: "Benjamin Franklin", isCorrect: false },
      ],
    },
    {
      text: "What is the largest state in the US?",
      options: [
        { id: 0, text: "California", isCorrect: false },
        { id: 1, text: "Alaska", isCorrect: true },
        { id: 2, text: "Texas", isCorrect: false },
        { id: 3, text: "Montana", isCorrect: false },
      ],
    },
    {
      text: "Which of the following countries DO NOT border the US?",
      options: [
        { id: 0, text: "Canada", isCorrect: false },
        { id: 1, text: "Russia", isCorrect: true },
        { id: 2, text: "Cuba", isCorrect: false },
        { id: 3, text: "Mexico", isCorrect: false },
      ],
    },
  ];

  const optionClicked = (option) => {
    if (option.isCorrect) {
      setScore(score + 1);
    }
    setSelectedOption(option.id);
    setTimeout(() => {
      if (currentQuestion + 1 < questions.length) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setFinalResult(true);
      }
      setSelectedOption(null);
    }, 600); // Delay before moving to the next question
  };

  // restart the Quiz
  const resetQuiz = () => {
    setCurrentQuestion(0);
    setFinalResult(false);
    setScore(0);
    setSelectedOption(null);
  };

  return (
    <div className="App">
      {/*1. Header */}
      <h1>USA Quiz</h1>

      {/* 2. Current Score */}
      <h2>Current Score : {score} </h2>

      {/* 3. Progress Bar*/}

      <ProgressBar
        totalQuestions={questions.length}
        currentQuestion={currentQuestion}
      />
      <span>Progress:{(currentQuestion / questions.length) * 100}%</span>

      {finalResult ? (
        <div className="final-result">
          <h1>Final Results</h1>
          <h2>
            {score} out of {questions.length} correct - (
            {(score / questions.length) * 100}%)
          </h2>
          {score >= 3 && (
            <div className="confetti-wrapper">
              <Confetti key={score} run={true} />
            </div>
          )}
          <button onClick={() => resetQuiz()}>Reset Quiz</button>
        </div>
      ) : (
        /* 3. Question Cards */
        <div className="question-card">
          <h2>
            Question {currentQuestion + 1} out of {questions.length}
          </h2>
          <h3 className="question-text">{questions[currentQuestion].text}</h3>
          <ul>
            {questions[currentQuestion].options.map((option) => {
              return (
                <li
                  key={option.id}
                  onClick={() => optionClicked(option)}
                  className={
                    selectedOption !== null
                      ? option.isCorrect
                        ? "correct"
                        : option.id === selectedOption
                          ? "incorrect"
                          : ""
                      : ""
                  }
                >
                  {option.text}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
