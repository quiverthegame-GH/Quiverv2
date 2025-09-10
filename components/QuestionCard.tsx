import React from 'react';
import { TriviaQuestion, GameState } from '../types';
import Timer from './Timer';
import { useTranslations } from '../LanguageContext';

type OptionKey = 'A' | 'B' | 'C' | 'D';

interface QuestionCardProps {
  question: TriviaQuestion;
  onAnswerSelect: (answerKey: OptionKey) => void;
  selectedAnswers: OptionKey[];
  showTimer: boolean;
  timeLeft: number;
  duration: number;
  gameState: GameState;
  isMultiAnswerActive: boolean;
  onMultiAnswerClick: () => void;
}

const OptionButton: React.FC<{
    letter: OptionKey;
    text: string;
    question: TriviaQuestion;
    selectedAnswers: OptionKey[];
    onAnswerSelect: (answerKey: OptionKey) => void;
    isAnswered: boolean;
    isMultiAnswerActive: boolean;
}> = ({ letter, text, question, selectedAnswers, onAnswerSelect, isAnswered, isMultiAnswerActive }) => {
    const isCorrect = letter === question.correctAnswer;
    const isSelected = selectedAnswers.includes(letter);

    let buttonClasses = "w-full flex items-center space-x-4 p-3 rounded-lg border transition-all duration-200 text-left disabled:cursor-not-allowed";
    
    if (isAnswered) {
        if (isCorrect) {
            buttonClasses += " bg-brand-light-green/30 border-brand-light-green text-brand-dark-green font-semibold transform scale-105 shadow-lg";
        } else if (isSelected) {
            buttonClasses += " bg-brand-incorrect/30 border-brand-incorrect text-brand-dark-green opacity-80";
        } else {
            buttonClasses += " bg-black/20 border-transparent opacity-60";
        }
    } else {
        if (isSelected) { // For selections in multi-answer mode before revealing
            buttonClasses += " bg-brand-yellow/30 border-brand-yellow";
        } else {
            buttonClasses += " bg-black/20 border-transparent hover:border-brand-orange/50 cursor-pointer";
        }
    }

    const isDisabled = isAnswered || (isMultiAnswerActive && selectedAnswers.length >= 2) || (isSelected && isMultiAnswerActive);

    return (
        <button
            onClick={() => onAnswerSelect(letter)}
            disabled={isDisabled}
            className={buttonClasses}
        >
            <div className={`flex-shrink-0 h-10 w-10 flex items-center justify-center font-bold rounded-md text-lg transition-colors duration-200
                ${isAnswered && (isCorrect || isSelected) ? 'bg-white/20 text-brand-dark-green' : 'bg-brand-orange text-brand-dark-green'}
            `}>
                {letter}
            </div>
            <span dangerouslySetInnerHTML={{ __html: text }}></span>
        </button>
    );
};

const getDifficultyStyles = (difficulty: string): string => {
    switch (difficulty) {
        case 'Easy':
            return 'text-brand-light-green bg-brand-light-green/20';
        case 'Medium':
            return 'text-brand-orange bg-brand-orange/20'; // brand-orange is yellow
        case 'Hard':
            return 'text-brand-yellow bg-brand-yellow/20'; // brand-yellow is orange
        case 'Expert':
            return 'text-brand-incorrect bg-brand-incorrect/20';
        default:
            return 'text-brand-orange bg-brand-orange/20';
    }
};

const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  onAnswerSelect,
  selectedAnswers,
  showTimer,
  timeLeft,
  duration,
  gameState,
  isMultiAnswerActive,
  onMultiAnswerClick
}) => {
  const isAnswered = gameState === GameState.ANSWER_DISPLAYED;
  const { t } = useTranslations();

  return (
    <div className="w-full flex flex-col gap-6 text-center animate-pop-in">
      <div className={`text-sm font-semibold uppercase tracking-wider px-3 py-1 rounded-full self-center ${getDifficultyStyles(question.difficulty)}`}>
        {t(`difficulties.${question.difficulty}`)}
      </div>
      <h2 className="text-2xl lg:text-3xl font-semibold leading-tight" dangerouslySetInnerHTML={{ __html: question.question }} />
      {showTimer && <Timer timeLeft={timeLeft} duration={duration} />}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {(Object.keys(question.options) as OptionKey[]).map((key) => (
            <OptionButton
                key={key}
                letter={key}
                text={question.options[key]}
                question={question}
                selectedAnswers={selectedAnswers}
                onAnswerSelect={onAnswerSelect}
                isAnswered={isAnswered}
                isMultiAnswerActive={isMultiAnswerActive}
            />
        ))}
      </div>
      {showTimer && (
        <div className="mt-2">
            <button
                onClick={onMultiAnswerClick}
                className={`w-full max-w-xs mx-auto px-6 py-3 text-lg font-semibold text-brand-white rounded-lg shadow-md transition-all duration-300 ease-in-out transform active:scale-100 focus:outline-none focus:ring-4 focus:ring-[#dd5e85]/50
                  ${isMultiAnswerActive 
                    ? 'bg-[#dd5e85] hover:scale-100' 
                    : 'bg-[#dd5e85]/80 hover:bg-[#dd5e85] hover:scale-105'
                  }`
                }
            >
                {isMultiAnswerActive ? t('selectTwoAnswers') : t('multiAnswer')}
            </button>
        </div>
      )}
    </div>
  );
};

export default QuestionCard;