import React from 'react';
import { CATEGORIES, DIFFICULTIES, GAME_MODES } from '../constants';
import type { GameMode } from '../types';
import { useTranslations } from '../LanguageContext';

interface ControlsProps {
  categories: string[];
  onCategoryToggle: (category: string) => void;
  difficulty: string;
  setDifficulty: (difficulty: string) => void;
  gameMode: GameMode;
  setGameMode: (mode: GameMode) => void;
  isDisabled: boolean;
}

const SelectInput: React.FC<{
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: string[];
  isDisabled: boolean;
  id: string;
  t: (key: string) => string;
}> = ({ label, value, onChange, options, isDisabled, id, t }) => (
  <div className="relative w-full">
    <label htmlFor={id} className="absolute -top-2 left-3 px-1 bg-brand-yellow text-xs text-brand-white">{label}</label>
    <select
      id={id}
      value={value}
      onChange={onChange}
      disabled={isDisabled}
      className="bg-brand-white/10 text-brand-white font-medium shadow rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-brand-light-green focus:outline-none transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed appearance-none"
    >
      {options.map((option) => (
        <option key={option} value={option} className="bg-brand-dark-green text-brand-white">{t(`difficulties.${option}`)}</option>
      ))}
    </select>
    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-brand-white">
        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
    </div>
  </div>
);

const Controls: React.FC<ControlsProps> = ({ categories, onCategoryToggle, difficulty, setDifficulty, gameMode, setGameMode, isDisabled }) => {
  const { t } = useTranslations();
  
  return (
    <div className="w-full max-w-3xl flex flex-col gap-6 animate-fade-in">
      <div className="relative">
        <label className="absolute -top-2 left-3 px-1 bg-brand-yellow text-xs text-brand-white">{t('categoriesLabel')}</label>
        <div className="pt-5 p-2 bg-brand-white/10 rounded-lg flex flex-wrap gap-2 justify-center">
          {CATEGORIES.map((category) => {
            const isSelected = categories.includes(category);
            return (
              <button
                key={category}
                onClick={() => onCategoryToggle(category)}
                disabled={isDisabled}
                className={`px-3 py-1 text-sm font-medium rounded-full transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed
                  ${isSelected
                    ? 'bg-brand-orange text-brand-white shadow-md'
                    : 'bg-black/10 hover:bg-black/20 text-brand-white'
                  }`}
              >
                {t(`categories.${category}`)}
              </button>
            );
          })}
        </div>
      </div>
      <div className="max-w-xl mx-auto w-full grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
        <SelectInput
          id="difficulty-select"
          label={t('difficultyLabel')}
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          options={DIFFICULTIES}
          isDisabled={isDisabled}
          t={t}
        />
        <div className="relative w-full">
            <label className="absolute -top-2 left-3 px-1 bg-brand-yellow text-xs text-brand-white">{t('gameModeLabel')}</label>
            <div className="flex h-full bg-brand-white/10 rounded-lg p-1">
                {(Object.values(GAME_MODES) as GameMode[]).map((mode) => (
                    <button
                        key={mode}
                        onClick={() => setGameMode(mode)}
                        disabled={isDisabled}
                        className={`w-1/2 rounded py-1.5 text-sm font-semibold transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed
                            ${gameMode === mode
                                ? 'bg-brand-orange text-brand-white shadow'
                                : 'text-brand-white/80 hover:bg-brand-white/10'
                            }
                        `}
                    >
                        {mode}
                    </button>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Controls;