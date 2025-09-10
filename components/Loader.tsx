import React from 'react';
import { useTranslations } from '../LanguageContext';

const Loader: React.FC = () => {
  const { t } = useTranslations();
  return (
    <div className="flex flex-col items-center justify-center gap-4 text-center animate-fade-in" aria-label="Loading question">
      <div className="w-16 h-16 border-4 border-brand-light-green border-t-transparent rounded-full animate-spin"></div>
      <p className="text-lg opacity-70">{t('loaderText')}</p>
    </div>
  );
};

export default Loader;