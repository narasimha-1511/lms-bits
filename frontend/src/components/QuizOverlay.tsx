import { useState } from 'react';
import type { QuizItem } from '../api/client';

interface QuizOverlayProps {
  quizItem: QuizItem;
  onAnswer: (selectedIndex: number, isCorrect: boolean) => void;
  onContinue: () => void;
}

export function QuizOverlay({ quizItem, onAnswer, onContinue }: QuizOverlayProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleSelect = (index: number) => {
    if (submitted) return;
    setSelected(index);
  };

  const handleSubmit = () => {
    if (selected === null) return;
    const correct = selected === quizItem.answer;
    setIsCorrect(correct);
    setSubmitted(true);
    onAnswer(selected, correct);
  };

  const handleContinue = () => {
    setSelected(null);
    setSubmitted(false);
    onContinue();
  };

  return (
    <div className="quiz-overlay">
      <div className="quiz-overlay-card">
        <h3>{quizItem.question}</h3>
        <div className="quiz-options">
          {quizItem.options.map((opt, i) => {
            let className = 'quiz-option';
            if (submitted) {
              if (i === quizItem.answer) className += ' correct';
              else if (i === selected) className += ' incorrect';
            } else if (i === selected) {
              className += ' selected';
            }
            return (
              <button
                key={i}
                className={className}
                onClick={() => handleSelect(i)}
                disabled={submitted}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {submitted && (
          <p className={`quiz-feedback ${isCorrect ? 'correct' : 'incorrect'}`}>
            {isCorrect ? 'Correct!' : 'Incorrect'}
          </p>
        )}

        {!submitted ? (
          <button
            className="btn btn-primary btn-block"
            onClick={handleSubmit}
            disabled={selected === null}
          >
            Submit Answer
          </button>
        ) : (
          <button className="btn btn-secondary btn-block" onClick={handleContinue}>
            Continue
          </button>
        )}
      </div>
    </div>
  );
}
