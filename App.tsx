import React, { useState, useCallback, useEffect, useRef } from 'react';
import { GameState } from './types';
import type { TriviaQuestion, GameMode } from './types';
import { CATEGORIES, DIFFICULTIES, MODE_DURATIONS, GAME_MODES } from './constants';
import { generateTriviaQuestion } from './services/geminiService';
import Header from './components/Header';
import Controls from './components/Controls';
import QuiverButton from './components/QuiverButton';
import QuestionCard from './components/QuestionCard';
import AnswerCard from './components/AnswerCard';
import Loader from './components/Loader';
import ErrorDisplay from './components/ErrorDisplay';
import { useTranslations } from './LanguageContext';
import LanguageSelector from './LanguageSelector';

const createShuffledBatch = (): string[] => {
    const batch = [
        ...Array(4).fill('Medium'),
        ...Array(3).fill('Easy'),
        ...Array(2).fill('Hard'),
        ...Array(1).fill('Expert'),
    ];
    // Fisher-Yates shuffle
    for (let i = batch.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [batch[i], batch[j]] = [batch[j], batch[i]];
    }
    return batch;
};

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.START);
  const [categories, setCategories] = useState<string[]>([CATEGORIES[0]]);
  const [difficulty, setDifficulty] = useState<string>(DIFFICULTIES[1]);
  const [gameMode, setGameMode] = useState<GameMode>(GAME_MODES.BLITZ as GameMode);
  const [currentQuestion, setCurrentQuestion] = useState<TriviaQuestion | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Array<'A' | 'B' | 'C' | 'D'>>([]);
  const [isMultiAnswerActive, setIsMultiAnswerActive] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [difficultyBatch, setDifficultyBatch] = useState<string[]>([]);
  
  const { language, t } = useTranslations();
  const roundDuration = MODE_DURATIONS[gameMode];
  const [timer, setTimer] = useState(roundDuration);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (gameState === GameState.QUESTION_DISPLAYED) {
      setTimer(roundDuration);
      timerRef.current = window.setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
    } else if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }

    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
      }
    };
  }, [gameState, roundDuration]);

  useEffect(() => {
    if (timer <= 0 && gameState === GameState.QUESTION_DISPLAYED) {
      setGameState(GameState.ANSWER_DISPLAYED);
    }
  }, [timer, gameState]);
  
  useEffect(() => {
    if (difficulty !== 'All Levels') {
      setDifficultyBatch([]);
    }
  }, [difficulty]);

  const handleCategoryToggle = useCallback((categoryToToggle: string) => {
    setCategories(prev => {
      const isSelected = prev.includes(categoryToToggle);
      if (isSelected) {
        if (prev.length === 1) return prev; // Prevent unselecting the last one
        return prev.filter(c => c !== categoryToToggle);
      } else {
        return [...prev, categoryToToggle];
      }
    });
  }, []);

  const handleAnswerSelect = useCallback((answer: 'A' | 'B' | 'C' | 'D') => {
    if (gameState !== GameState.QUESTION_DISPLAYED) return;

    if (isMultiAnswerActive) {
        if (selectedAnswers.includes(answer)) return;

        const newAnswers = [...selectedAnswers, answer];
        setSelectedAnswers(newAnswers);
        if (newAnswers.length === 2) {
            setGameState(GameState.ANSWER_DISPLAYED);
        }
    } else {
        setSelectedAnswers([answer]);
        setGameState(GameState.ANSWER_DISPLAYED);
    }
  }, [gameState, isMultiAnswerActive, selectedAnswers]);

  const handleMultiAnswerClick = useCallback(() => {
    setIsMultiAnswerActive(prevIsActive => {
      if (prevIsActive) {
        setSelectedAnswers([]);
      }
      return !prevIsActive;
    });
  }, []);

  const handleQuiverClick = useCallback(async () => {
    if (gameState === GameState.LOADING) return;

    setGameState(GameState.LOADING);
    setError(null);
    setCurrentQuestion(null);
    setSelectedAnswers([]);
    setIsMultiAnswerActive(false);

    try {
      let finalDifficulty = difficulty;
      let nextBatch = [...difficultyBatch];

      if (difficulty === 'All Levels') {
          if (nextBatch.length === 0) {
              nextBatch = createShuffledBatch();
          }
          finalDifficulty = nextBatch.pop()!;
      }

      const question = await generateTriviaQuestion(categories, finalDifficulty, language);
      
      if (difficulty === 'All Levels') {
          setDifficultyBatch(nextBatch);
      }
      
      setCurrentQuestion(question);
      setGameState(GameState.QUESTION_DISPLAYED);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : t('errorMessageDefault');
      setError(errorMessage);
      setGameState(GameState.ERROR);
    }
  }, [categories, difficulty, gameState, language, t, difficultyBatch]);
  
  const handleResetGame = useCallback(() => {
    setGameState(GameState.START);
    setCurrentQuestion(null);
    setSelectedAnswers([]);
    setIsMultiAnswerActive(false);
    setError(null);
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setTimer(roundDuration);
    setDifficultyBatch([]);
  }, [roundDuration]);
  
  const isControlsDisabled = gameState === GameState.LOADING || gameState === GameState.QUESTION_DISPLAYED || gameState === GameState.ANSWER_DISPLAYED;

  const renderContent = () => {
    switch (gameState) {
      case GameState.LOADING:
        return <Loader />;
      case GameState.QUESTION_DISPLAYED:
      case GameState.ANSWER_DISPLAYED:
        return currentQuestion && (
          <div className="w-full flex flex-col gap-8">
            <QuestionCard
              question={currentQuestion}
              onAnswerSelect={handleAnswerSelect}
              selectedAnswers={selectedAnswers}
              showTimer={gameState === GameState.QUESTION_DISPLAYED}
              timeLeft={timer}
              duration={roundDuration}
              gameState={gameState}
              isMultiAnswerActive={isMultiAnswerActive}
              onMultiAnswerClick={handleMultiAnswerClick}
            />
            {gameState === GameState.ANSWER_DISPLAYED && <AnswerCard question={currentQuestion} />}
          </div>
        );
      case GameState.ERROR:
        return <ErrorDisplay message={error || t('errorMessageDefault')} />;
      case GameState.START:
      default:
        return (
            <div className="text-center animate-fade-in">
                <h2 className="text-3xl font-bold mb-2">{t('welcomeTitle')}</h2>
                <p className="text-lg opacity-70">{t('welcomeSubtitle')}</p>
            </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-brand-yellow font-sans flex flex-col items-center justify-center p-4 selection:bg-brand-orange/30 relative">
        <LanguageSelector />
        <div className="w-full max-w-3xl mx-auto flex flex-col items-center gap-8">
            <Header />
            {gameState === GameState.START && (
              <Controls
                  categories={categories}
                  onCategoryToggle={handleCategoryToggle}
                  difficulty={difficulty}
                  setDifficulty={setDifficulty}
                  gameMode={gameMode}
                  setGameMode={setGameMode}
                  isDisabled={isControlsDisabled}
              />
            )}
            <main className="w-full min-h-[350px] flex items-center justify-center p-6 bg-brand-white text-brand-dark-green rounded-2xl shadow-2xl shadow-black/20">
              {renderContent()}
            </main>
            <div className="w-full max-w-sm mx-auto flex items-center gap-4">
              <div className="flex-grow">
                <QuiverButton
                    onClick={handleQuiverClick}
                    gameState={gameState}
                />
              </div>
              {gameState !== GameState.START && (
                <button
                  onClick={handleResetGame}
                  className="flex-shrink-0 h-16 w-16 flex items-center justify-center text-brand-white/70 bg-brand-dark-green rounded-xl shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 hover:text-brand-white active:scale-100 focus:outline-none focus:ring-4 focus:ring-brand-light-green/50"
                  aria-label={t('gameSettingsAriaLabel')}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 011.45.12l.773.774c.39.39.44 1.02.12 1.45l-.527.737c-.25.35-.272.806-.108 1.204.165.397.505.71.93.78l.893.15c.543.09.94.56.94 1.11v1.094c0 .55-.397 1.02-.94 1.11l-.893.149c-.425.07-.765.383-.93.78-.165.398-.143.854.108 1.204l.527.738c.32.43.27.96-.12 1.45l-.773.773a1.125 1.125 0 01-1.449.12l-.738-.527c-.35-.25-.806-.272-1.203-.107-.397.165-.71.505-.78.93l-.15.894c-.09.542-.56.94-1.11.94h-1.094c-.55 0-1.02-.398-1.11-.94l-.149-.894c-.07-.424-.384-.764-.78-.93-.398-.164-.855-.142-1.205.108l-.737.527a1.125 1.125 0 01-1.45-.12l-.773-.774a1.125 1.125 0 01-.12-1.45l.527-.737c.25-.35.273-.806-.108-1.204-.165-.397-.505-.71-.93-.78l-.894-.15c-.542-.09-.94-.56-.94-1.11v-1.094c0 .55.398-1.02.94-1.11l.894-.149c.424-.07.765-.383.93-.78.165-.398.143-.854-.108-1.204l-.527-.738a1.125 1.125 0 01.12-1.45l.773-.773a1.125 1.125 0 011.45-.12l.737.527c.35.25.807.272 1.204.107.397-.165.71-.505.78-.93l.15-.893z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </button>
              )}
            </div>
        </div>
        <footer className="absolute bottom-4 text-xs text-brand-dark-green/60">
            {t('poweredBy')}
        </footer>
    </div>
  );
};

export default App;