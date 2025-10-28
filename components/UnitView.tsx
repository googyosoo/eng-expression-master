import React, { useState } from 'react';
import { Unit } from '../types';
import ProgressBar from './ProgressBar';
import StepConcept from './steps/StepConcept';
import StepExamples from './steps/StepExamples';
import StepQuiz from './steps/StepQuiz';
import StepSpeaking from './steps/StepSpeaking';
import { ArrowLeftIcon } from './icons';

interface UnitViewProps {
  unit: Unit;
  onGoBack: () => void;
}

const TOTAL_STEPS = 4;

const UnitView: React.FC<UnitViewProps> = ({ unit, onGoBack }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const goToNextStep = () => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleQuizComplete = () => {
    setQuizCompleted(true);
    goToNextStep();
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <StepConcept unit={unit} />;
      case 2:
        return <StepExamples unit={unit} />;
      case 3:
        return <StepQuiz unit={unit} onQuizComplete={handleQuizComplete} />;
      case 4:
        return <StepSpeaking unit={unit} />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <button onClick={onGoBack} className="flex items-center gap-2 text-slate-600 hover:text-sky-600 font-semibold mb-6 transition-colors">
        <ArrowLeftIcon />
        <span>전체 목록으로</span>
      </button>

      <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
        <header className="mb-8">
           <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 flex items-center gap-4">
            <span className="text-4xl md:text-5xl">{unit.emoji}</span>
            <span>{unit.title}</span>
          </h2>
          <ProgressBar currentStep={currentStep} totalSteps={TOTAL_STEPS} />
        </header>

        <main className="mb-8 min-h-[300px]">
          {renderStep()}
        </main>
        
        {currentStep < TOTAL_STEPS && !(currentStep === 3 && !quizCompleted) && (
            <div className="text-right">
                <button 
                    onClick={goToNextStep}
                    className="bg-sky-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-sky-600 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
                >
                    다음으로
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default UnitView;
