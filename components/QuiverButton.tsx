import React from 'react';
import { GameState } from '../types';
import { useTranslations } from '../LanguageContext';

interface QuiverButtonProps {
  onClick: () => void;
  gameState: GameState;
}

const QuiverButton: React.FC<QuiverButtonProps> = ({ onClick, gameState }) => {
  const isLoading = gameState === GameState.LOADING;
  const { t } = useTranslations();

  const getButtonText = () => {
    switch (gameState) {
      case GameState.START:
      case GameState.QUESTION_DISPLAYED:
      case GameState.ANSWER_DISPLAYED:
      case GameState.ERROR:
        return t('newQuestion');
      case GameState.LOADING:
        return t('thinking');
      default:
        return 'Quiver!';
    }
  };

  return (
    <button
      onClick={onClick}
      disabled={isLoading}
      className="w-full max-w-sm h-16 px-8 py-4 text-xl font-bold text-brand-white bg-brand-dark-green rounded-xl shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 hover:bg-brand-light-green active:scale-100 disabled:cursor-not-allowed disabled:opacity-70 focus:outline-none focus:ring-4 focus:ring-brand-light-green/50"
    >
      <span className="flex items-center justify-center">
        {isLoading ? (
          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        ) : null}
        {getButtonText()}
      </span>
    </button>
  );
};

export default QuiverButton;