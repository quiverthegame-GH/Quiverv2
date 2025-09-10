import React from 'react';
import { useTranslations } from '../LanguageContext';

interface ErrorDisplayProps {
  message: string;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message }) => {
  const { t } = useTranslations();
  return (
    <div className="flex flex-col items-center justify-center gap-4 text-center text-brand-incorrect animate-pop-in" role="alert">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <h2 className="text-2xl font-bold">{t('errorTitle')}</h2>
      <p className="max-w-md bg-brand-incorrect/30 p-3 rounded-lg text-brand-dark-green border border-brand-incorrect/50">{message}</p>
      <p className="opacity-70">{t('errorSuggestion')}</p>
    </div>
  );
};

export default ErrorDisplay;