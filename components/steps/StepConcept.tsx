import React from 'react';
import { Unit } from '../../types';
import { LightbulbIcon } from '../icons';

interface StepConceptProps {
  unit: Unit;
}

const StepConcept: React.FC<StepConceptProps> = ({ unit }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">개념 설명 (Concept)</h3>
        <p className="text-lg text-slate-700 leading-relaxed whitespace-pre-wrap">{unit.concept}</p>
      </div>
      {unit.supplement && (
        <div className="p-4 bg-amber-50 border-l-4 border-amber-400 rounded-r-lg flex items-start gap-4">
          <div className="flex-shrink-0">
             <LightbulbIcon />
          </div>
          <div>
            <h4 className="font-semibold text-amber-900">추가 설명 (Tip)</h4>
            <p className="text-amber-800 mt-1">{unit.supplement}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default StepConcept;