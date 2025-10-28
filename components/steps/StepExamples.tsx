import React from 'react';
import { Unit } from '../../types';

interface StepExamplesProps {
  unit: Unit;
}

const StepExamples: React.FC<StepExamplesProps> = ({ unit }) => {
  return (
    <div className="animate-fade-in">
      <h3 className="text-xl font-bold text-slate-800 mb-4">예시 문장 (Examples)</h3>
      <ul className="space-y-3">
        {unit.examples.map((example, index) => (
          <li key={index} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
            <span className="text-sky-500 font-bold mt-1">✓</span>
            <p className="text-lg text-slate-700">{example}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StepExamples;