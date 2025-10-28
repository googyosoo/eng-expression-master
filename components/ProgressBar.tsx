import React from 'react';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

const stepNames = ["Concept", "Examples", "Quiz", "Practice"];

const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, totalSteps }) => {
  return (
    <div aria-label="Learning Progress">
      <div className="flex justify-between mb-2">
        {stepNames.map((name, index) => (
          <div key={index} className="text-center" style={{ width: `${100 / totalSteps}%` }}>
            <span
              className={`text-xs md:text-sm font-bold ${
                index + 1 <= currentStep ? 'text-sky-600' : 'text-slate-400'
              }`}
            >
              {name}
            </span>
          </div>
        ))}
      </div>
      <div className="w-full bg-slate-200 rounded-full h-3 relative">
        <div
          className="bg-sky-500 h-3 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
          role="progressbar"
          aria-valuenow={currentStep}
          aria-valuemin={1}
          aria-valuemax={totalSteps}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;