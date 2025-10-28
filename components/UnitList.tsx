import React from 'react';
import { Unit } from '../types';

interface UnitListProps {
  units: Unit[];
  onSelectUnit: (unit: Unit) => void;
}

const UnitList: React.FC<UnitListProps> = ({ units, onSelectUnit }) => {
  // Fix: Replaced `reduce` with a more explicit `forEach` loop.
  // This improves readability and ensures correct type inference for `groupedUnits`,
  // preventing `chapterUnits` from being typed as `unknown`.
  const groupedUnits: Record<string, Unit[]> = {};
  units.forEach((unit) => {
    (groupedUnits[unit.chapter] = groupedUnits[unit.chapter] || []).push(unit);
  });

  return (
    <div className="space-y-12">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800">English Expressions Master</h2>
        <p className="mt-2 text-lg text-slate-600">75개의 핵심 표현으로 영어 실력을 업그레이드하세요!</p>
      </div>
      {Object.entries(groupedUnits).map(([chapter, chapterUnits]) => (
        <div key={chapter} className="animate-fade-in">
          <h3 className="text-2xl font-bold text-slate-800 mb-6 border-b-2 border-sky-200 pb-3">
            {chapter}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {chapterUnits.map((unit) => (
              <button
                key={unit.id}
                onClick={() => onSelectUnit(unit)}
                className="p-6 bg-white rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 text-left focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 flex flex-col h-full"
              >
                <div className="flex-grow">
                  <p className="text-4xl mb-3">{unit.emoji}</p>
                  <h4 className="text-xl font-bold text-slate-900">{unit.title}</h4>
                  <p className="text-slate-600 mt-1 font-semibold">"{unit.expression}"</p>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <p className="text-sm text-slate-500">{unit.concept.substring(0, 70)}...</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default UnitList;