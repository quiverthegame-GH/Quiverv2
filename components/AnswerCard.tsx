import React from 'react';
import type { TriviaQuestion } from '../types';
import { useTranslations } from '../LanguageContext';

interface AnswerCardProps {
  question: TriviaQuestion;
}

const AnswerCard: React.FC<AnswerCardProps> = ({ question }) => {
  const { correctAnswer, options, explanation } = question;
  const correctOptionText = options[correctAnswer];
  const { t } = useTranslations();

  return (
    <div className="w-full flex flex-col gap-6 text-center animate-pop-in">
      <div>
        <p className="text-lg opacity-70 mb-1">{t('correctAnswerIs')}</p>
        <h2 className="text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-light-green to-green-300">
            {correctAnswer}: {correctOptionText}
        </h2>
      </div>
      <div className="text-left bg-black/20 p-4 rounded-lg">
        <h3 className="font-semibold text-brand-dark-green mb-2 text-lg">{t('explanation')}</h3>
        <p className="text-brand-dark-green/70 leading-relaxed" dangerouslySetInnerHTML={{ __html: explanation }} />
      </div>
    </div>
  );
};

export default AnswerCard;