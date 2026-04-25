import { useState } from 'react';
import { HomePage } from './components/HomePage';
import { TypingPractice, TestResults } from './components/TypingPractice';
import { ResultsSummary } from './components/ResultsSummary';
import { PracticeLevels } from './components/PracticeLevels';
import { BasicExercises } from './components/BasicExercises';
import { ExercisePractice } from './components/ExercisePractice';
import { IntermediateOptions } from './components/IntermediateOptions';
import { MixedKeyOptions } from './components/MixedKeyOptions';
import { MixedKeyCombinations, MixedKeyResults } from './components/MixedKeyCombinations';
import { ParagraphPractice, ParagraphResults } from './components/ParagraphPractice';
import { WordsPerMinute, WPMResults } from './components/WordsPerMinute';
import { IntermediateResults } from './components/IntermediateResults';
import { CustomTextPractice } from './components/CustomTextPractice';
import { IntermediateCustomText, CustomTextResults } from './components/IntermediateCustomText';

type AppState = 'home' | 'practice' | 'results' | 'levels' | 'basic-exercises' | 'exercise' |
  'intermediate-options' | 'mixed-key-options' | 'mixed-keys' | 'paragraph' | 'wpm' | 'intermediate-results' | 'custom-text' | 'custom-text-intermediate';

type IntermediateResultsType = MixedKeyResults | ParagraphResults | WPMResults | CustomTextResults;

const exercises = [
  { id: 1, text: 'asdfgf ;lkjhj asdfgf ;lkjhj asdfgf ;lkjhj asdfgf ;lkjhj asdfgf ;lkjhj asdfgf ;lkjhj' },
  { id: 2, text: 'awerqfa ;oiupj; awerqfa ;oiupj; awerqfa ;oiupj; awerqfa ;oiupj;' },
  { id: 3, text: 'gftfr hjyuj gftfr hjyuj gftfr hjyuj gftfr hjyuj gftfr hjyuj' },
  { id: 4, text: 'azxcvfa lkmnbj azxcvfa lkmnbj azxcvfa lkmnbj azxcvfa lkmnbj' },
  { id: 5, text: 'abcdefghijklmnopqrstuvwxyz Zyxwvutsrqponmlkjihgfedcba' },
  { id: 6, text: '123454 098767 123454 098767 123454 098767 123454 098767 123454' },
  { id: 7, text: 'Using the Shift Keys Using the Shift Keys Using the Shift Keys Using th' },
  { id: 8, text: 'custom' },
];

export default function App() {
  const [appState, setAppState] = useState<AppState>('home');
  const [testResults, setTestResults] = useState<TestResults | null>(null);
  const [selectedExercise, setSelectedExercise] = useState<number | null>(null);
  const [intermediateResults, setIntermediateResults] = useState<IntermediateResultsType | null>(null);
  const [selectedLetterType, setSelectedLetterType] = useState<'lowercase' | 'uppercase' | 'mixed'>('mixed');

  const handleStartPractice = () => {
    setAppState('levels');
    setTestResults(null);
  };

  const handleSelectLevel = (level: 'basic' | 'intermediate' | 'advanced') => {
    if (level === 'basic') {
      setAppState('basic-exercises');
    } else if (level === 'intermediate') {
      setAppState('intermediate-options');
    }
    // Other levels can be implemented later
  };

  const handleSelectExercise = (exerciseId: number) => {
    setSelectedExercise(exerciseId);
    if (exerciseId === 8) {
      setAppState('custom-text');
    } else {
      setAppState('exercise');
    }
  };

  const handleTestComplete = (results: TestResults) => {
    setTestResults(results);
    setAppState('results');
  };

  const handleTryAgain = () => {
    setAppState('practice');
    setTestResults(null);
  };

  const handleBackToHome = () => {
    setAppState('home');
    setTestResults(null);
    setSelectedExercise(null);
    setIntermediateResults(null);
  };

  const handleBackToLevels = () => {
    setAppState('levels');
    setSelectedExercise(null);
  };

  const handleBackToExercises = () => {
    setAppState('basic-exercises');
    setSelectedExercise(null);
  };

  const handleExerciseComplete = () => {
    setAppState('basic-exercises');
    setSelectedExercise(null);
  };

  const handleSelectIntermediateOption = (option: 'mixed-keys' | 'paragraph' | 'wpm' | 'custom-text-intermediate') => {
    if (option === 'mixed-keys') {
      setAppState('mixed-key-options');
    } else {
      setAppState(option);
    }
  };

  const handleSelectMixedKeyOption = (letterType: 'lowercase' | 'uppercase' | 'mixed') => {
    setSelectedLetterType(letterType);
    setAppState('mixed-keys');
  };

  const handleIntermediateComplete = (results: IntermediateResultsType) => {
    setIntermediateResults(results);
    setAppState('intermediate-results');
  };

  const handleBackToIntermediateOptions = () => {
    setAppState('intermediate-options');
    setIntermediateResults(null);
  };

  const handleBackToMixedKeyOptions = () => {
    setAppState('mixed-key-options');
  };

  const handleIntermediateTryAgain = () => {
    if (intermediateResults) {
      if (intermediateResults.type === 'mixed-keys') {
        setAppState('mixed-key-options');
      } else if (intermediateResults.type === 'custom-text') {
        setAppState('custom-text-intermediate');
      } else {
        setAppState(intermediateResults.type);
      }
      setIntermediateResults(null);
    }
  };

  const currentExercise = selectedExercise 
    ? exercises.find(ex => ex.id === selectedExercise)
    : null;

  return (
    <div className="size-full">
      {appState === 'home' && (
        <HomePage onStartPractice={handleStartPractice} />
      )}
      
      {appState === 'levels' && (
        <PracticeLevels 
          onSelectLevel={handleSelectLevel}
          onBackToHome={handleBackToHome}
        />
      )}

      {appState === 'basic-exercises' && (
        <BasicExercises 
          onSelectExercise={handleSelectExercise}
          onBack={handleBackToLevels}
        />
      )}

      {appState === 'exercise' && currentExercise && currentExercise.id !== 8 && (
        <ExercisePractice
          exerciseText={currentExercise.text}
          exerciseId={currentExercise.id}
          onBack={handleBackToExercises}
          onComplete={handleExerciseComplete}
        />
      )}

      {appState === 'custom-text' && (
        <CustomTextPractice
          onBack={handleBackToExercises}
          onComplete={handleExerciseComplete}
        />
      )}

      {appState === 'intermediate-options' && (
        <IntermediateOptions 
          onSelectOption={handleSelectIntermediateOption}
          onBack={handleBackToLevels}
        />
      )}

      {appState === 'mixed-key-options' && (
        <MixedKeyOptions 
          onBack={handleBackToIntermediateOptions}
          onSelectOption={handleSelectMixedKeyOption}
        />
      )}

      {appState === 'mixed-keys' && (
        <MixedKeyCombinations 
          onBack={handleBackToMixedKeyOptions}
          onComplete={handleIntermediateComplete}
          letterType={selectedLetterType}
        />
      )}

      {appState === 'paragraph' && (
        <ParagraphPractice 
          onBack={handleBackToIntermediateOptions}
          onComplete={handleIntermediateComplete}
        />
      )}

      {appState === 'wpm' && (
        <WordsPerMinute
          onBack={handleBackToIntermediateOptions}
          onComplete={handleIntermediateComplete}
        />
      )}

      {appState === 'custom-text-intermediate' && (
        <IntermediateCustomText
          onBack={handleBackToIntermediateOptions}
          onComplete={handleIntermediateComplete}
        />
      )}

      {appState === 'intermediate-results' && intermediateResults && (
        <IntermediateResults 
          results={intermediateResults}
          onTryAgain={handleIntermediateTryAgain}
          onBackToHome={handleBackToHome}
        />
      )}
      
      {appState === 'practice' && (
        <TypingPractice 
          onComplete={handleTestComplete}
          onBackToHome={handleBackToHome}
        />
      )}
      
      {appState === 'results' && testResults && (
        <ResultsSummary 
          results={testResults}
          onTryAgain={handleTryAgain}
          onBackToHome={handleBackToHome}
        />
      )}
    </div>
  );
}