
import React, { useState, useEffect } from 'react';
import { Unit } from './types';
import { units } from './data/units';
import UnitList from './components/UnitList';
import UnitView from './components/UnitView';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(null);

  useEffect(() => {
    if (selectedUnit) {
      window.scrollTo(0, 0);
    }
  }, [selectedUnit]);

  const handleSelectUnit = (unit: Unit) => {
    setSelectedUnit(unit);
  };

  const handleGoBack = () => {
    setSelectedUnit(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        {selectedUnit ? (
          <UnitView unit={selectedUnit} onGoBack={handleGoBack} />
        ) : (
          <UnitList units={units} onSelectUnit={handleSelectUnit} />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default App;
