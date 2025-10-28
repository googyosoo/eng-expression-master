import React, { useState } from 'react';
import { Unit, QuizOption, QuizItem } from '../../types';

interface StepQuizProps {
  unit: Unit;
  onQuizComplete: () => void;
}

const difficultyTitles: { [key in '하' | '중' | '상']: string } = {
  하: '기초 다지기',
  중: '응용하기',
  상: '완벽 마스터',
};


const StepQuiz: React.FC<StepQuizProps> = ({ unit, onQuizComplete }) => {
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<QuizOption | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);

  const currentQuizItem: QuizItem = unit.quiz[currentQuizIndex];
  const isLastQuiz = currentQuizIndex === unit.quiz.length - 1;

  const handleOptionSelect = (option: QuizOption) => {
    if (showResult) return;
    setSelectedOption(option);
  };

  const handleCheckAnswer = () => {
    if (!selectedOption) return;
    if (selectedOption.isCorrect) {
      setCorrectAnswers(correctAnswers + 1);
    }
    setShowResult(true);
  };

  const handleNext = () => {
    if (isLastQuiz) {
      setCurrentQuizIndex(currentQuizIndex + 1); // Move to result screen
    } else {
      setShowResult(false);
      setSelectedOption(null);
      setCurrentQuizIndex(currentQuizIndex + 1);
    }
  };

  const getOptionClasses = (option: QuizOption) => {
    if (!showResult) {
      return `border-slate-300 hover:border-sky-500 hover:bg-sky-50 ${selectedOption === option ? 'border-sky-500 bg-sky-100 ring-2 ring-sky-400' : ''}`;
    }
    if (option.isCorrect) {
      return 'border-green-500 bg-green-100 ring-2 ring-green-400 cursor-default';
    }
    if (option === selectedOption && !option.isCorrect) {
      return 'border-red-500 bg-red-100 ring-2 ring-red-400 cursor-default';
    }
    return 'border-slate-300 cursor-default';
  };
  
  if (currentQuizIndex >= unit.quiz.length) {
    return (
        <div className="text-center p-8 bg-slate-50 rounded-lg animate-fade-in">
            <h3 className="text-2xl font-bold text-slate-800">🎉 퀴즈 완료!</h3>
            <p className="text-lg text-slate-600 mt-2">총 {unit.quiz.length}문제 중 {correctAnswers}문제를 맞추셨어요.</p>
            <button
                onClick={onQuizComplete}
                className="mt-6 bg-sky-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-sky-600 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
            >
                말하기 연습으로
            </button>
        </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <h3 className="text-xl font-bold text-slate-800 mb-1">퀴즈 (Quiz) - Level {currentQuizIndex + 1}</h3>
      <p className="text-sky-600 font-semibold mb-4">
        {difficultyTitles[currentQuizItem.difficulty]}
      </p>
      <div className="p-4 border border-slate-200 rounded-lg bg-slate-50">
        <p className="text-lg font-semibold text-slate-800 mb-4">{currentQuizItem.question}</p>
        <div className="space-y-3">
          {currentQuizItem.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleOptionSelect(option)}
              disabled={showResult}
              className={`w-full text-left p-4 border-2 rounded-lg transition-all duration-200 bg-white ${getOptionClasses(option)}`}
            >
              {option.text}
            </button>
          ))}
        </div>
      </div>
      
      {showResult && (
        <div className={`mt-4 p-4 rounded-lg ${selectedOption?.isCorrect ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'} border animate-fade-in`}>
          <h4 className={`font-bold text-lg ${selectedOption?.isCorrect ? 'text-green-800' : 'text-red-800'}`}>
            {selectedOption?.isCorrect ? '정답입니다!' : '아쉬워요!'}
          </h4>
          <p className="mt-1 text-slate-700">{currentQuizItem.explanation}</p>
        </div>
      )}

      <div className="text-right mt-6">
        {showResult ? (
            <button onClick={handleNext} className="bg-sky-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-sky-600 transition-colors">
              {isLastQuiz ? '결과 보기' : '다음 문제'}
            </button>
        ) : (
          <button onClick={handleCheckAnswer} disabled={!selectedOption} className="bg-slate-700 text-white font-bold py-2 px-6 rounded-lg hover:bg-slate-800 transition-colors disabled:bg-slate-300 disabled:cursor-not-allowed">
            정답 확인
          </button>
        )}
      </div>
    </div>
  );
};

export default StepQuiz;
