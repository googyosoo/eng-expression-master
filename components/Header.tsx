
import React from 'react';
import { LogoIcon } from './icons';

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm border-b border-slate-200">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center gap-3">
        <LogoIcon />
        <h1 className="text-xl font-bold text-slate-800">English Expressions Master</h1>
      </div>
    </header>
  );
};
