import { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ArrowLeft } from 'lucide-react';

interface ExercisePracticeProps {
  exerciseText: string;
  exerciseId: number;
  onBack: () => void;
  onComplete: () => void;
}

// Generate 650-character practice text by repeating the base text
const generate650CharText = (baseText: string): string => {
  let result = '';
  while (result.length < 650) {
    if (result.length > 0) {
      result += ' '; // Add space between repetitions
    }
    result += baseText;
  }
  return result.substring(0, 650); // Trim to exactly 650 characters
};

export function ExercisePractice({ exerciseText, exerciseId, onBack, onComplete }: ExercisePracticeProps) {
  // Generate the 650-character version of the exercise text
  const fullExerciseText = generate650CharText(exerciseText);
  
  const [isStarted, setIsStarted] = useState(false);
  const [currentInput, setCurrentInput] = useState('');
  const [completedCount, setCompletedCount] = useState(0);
  const [errorCount, setErrorCount] = useState(0);
  const [totalKeystrokes, setTotalKeystrokes] = useState(0);
  const [correctKeystrokes, setCorrectKeystrokes] = useState(0);
  const [hasError, setHasError] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [completedRepetitions, setCompletedRepetitions] = useState<string[]>([]);
  const [totalCorrectChars, setTotalCorrectChars] = useState(0);
  const [previousHadError, setPreviousHadError] = useState(false);
  
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const TARGET_COUNT = 650;

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (totalCorrectChars >= TARGET_COUNT) {
      handleStop();
      setTimeout(() => {
        alert(`✅ Completed!\n\nExercise ${exerciseId} completed successfully!\n\nStats:\n- Time: ${formatTime(timeElapsed)}\n- Accuracy: ${accuracy.toFixed(1)}%\n- Errors: ${errorCount}\n- Total Characters Typed: ${totalCorrectChars}`);
        onComplete();
      }, 500);
    }
  }, [totalCorrectChars]);

  const handleStartStop = () => {
    if (!isStarted) {
      // Start
      setIsStarted(true);
      setCurrentInput('');
      setCompletedCount(0);
      setErrorCount(0);
      setTotalKeystrokes(0);
      setCorrectKeystrokes(0);
      setHasError(false);
      setTimeElapsed(0);
      setCompletedRepetitions([]);
      setTotalCorrectChars(0);
      setPreviousHadError(false);
      
      // Start timer
      const startTime = Date.now();
      timerRef.current = setInterval(() => {
        setTimeElapsed(Math.floor((Date.now() - startTime) / 1000));
      }, 1000);
      
      // Focus input
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      // Stop
      handleStop();
    }
  };

  const handleStop = () => {
    setIsStarted(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const handleInputChange = (value: string) => {
    if (!isStarted) return;

    // Prevent paste
    if (value.length - currentInput.length > 1) {
      return;
    }

    const newChar = value[value.length - 1];
    
    if (value.length > currentInput.length) {
      // Character added
      setTotalKeystrokes(prev => prev + 1);
      
      // Check if character is correct
      const expectedChar = fullExerciseText[value.length - 1];
      if (newChar === expectedChar) {
        setCorrectKeystrokes(prev => prev + 1);
        setTotalCorrectChars(prev => prev + 1);
      }
    }

    // Check if current input matches the target text so far
    const isCorrect = fullExerciseText.startsWith(value);
    const currentHasError = !isCorrect && value.length > 0;
    
    setHasError(currentHasError);

    // Only increment error count when transitioning from correct to error state
    // Don't count if we're backspacing (value length decreased)
    if (currentHasError && !previousHadError && value.length > currentInput.length) {
      setErrorCount(prev => prev + 1);
    }
    
    // Update previous error state for next keystroke
    setPreviousHadError(currentHasError);

    // Check if the full pattern is typed correctly
    if (value === fullExerciseText) {
      // Success! Pattern completed
      setCompletedRepetitions(prev => [...prev, value]);
      setCompletedCount(prev => prev + 1);
      setCurrentInput('');
      setHasError(false);
      return;
    }

    // Don't allow input beyond the target text length
    if (value.length <= fullExerciseText.length) {
      setCurrentInput(value);
    }
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const accuracy = totalKeystrokes > 0 
    ? (correctKeystrokes / totalKeystrokes) * 100 
    : 100;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Prevent paste
    if ((e.ctrlKey || e.metaKey) && (e.key === 'v' || e.key === 'V')) {
      e.preventDefault();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl text-indigo-900">Exercise {exerciseId}</h1>
          <Button 
            variant="outline" 
            onClick={onBack}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Exercises
          </Button>
        </div>

        {/* Stats Section - 4 Blue Boxes */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {/* Timer */}
          <div className="bg-blue-500 text-white rounded-lg p-4 shadow-lg">
            <div className="text-sm opacity-90 mb-1">Timer</div>
            <div className="text-2xl font-mono">{formatTime(timeElapsed)}</div>
          </div>

          {/* Accuracy */}
          <div className="bg-blue-500 text-white rounded-lg p-4 shadow-lg">
            <div className="text-sm opacity-90 mb-1">Accuracy</div>
            <div className="text-2xl font-mono">{accuracy.toFixed(1)}%</div>
          </div>

          {/* Progress */}
          <div className="bg-blue-500 text-white rounded-lg p-4 shadow-lg">
            <div className="text-sm opacity-90 mb-1">Progress</div>
            <div className="text-2xl font-mono">{totalCorrectChars}/{TARGET_COUNT}</div>
          </div>

          {/* Errors */}
          <div className="bg-blue-500 text-white rounded-lg p-4 shadow-lg">
            <div className="text-sm opacity-90 mb-1">Errors</div>
            <div className="text-2xl font-mono">{errorCount}</div>
          </div>
        </div>

        {/* Practice Text Display - Orange Box - Reduced by 50% */}
        <div className="bg-orange-400 text-white rounded-lg p-3 mb-6 shadow-lg text-center max-w-2xl mx-auto">
          <div className="text-xs opacity-90 mb-1">Practice Text</div>
          <div className="text-xl font-mono tracking-wide break-all">{fullExerciseText.substring(0, 26)}</div>
          {isStarted && currentInput.length > 0 && (
            <div className="text-xs mt-2 opacity-90">
              Next expected: "{fullExerciseText[currentInput.length]}" (position {currentInput.length + 1})
            </div>
          )}
        </div>

        {/* Typing Input Area - Large Black Bordered Box - Increased Size */}
        <div className="bg-white rounded-lg p-1 mb-6 shadow-lg border-4 border-black">
          <div className="relative">
            {/* Faint practice text as background guide */}
            {isStarted && currentInput.length === 0 && (
              <div className="absolute inset-0 p-6 text-3xl font-mono text-gray-300 pointer-events-none whitespace-pre-wrap break-all z-0">
                {fullExerciseText}
              </div>
            )}
            <textarea
              ref={inputRef}
              value={currentInput}
              onChange={(e) => handleInputChange(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={!isStarted}
              className={`w-full h-96 p-6 text-3xl font-mono resize-none focus:outline-none rounded transition-colors relative z-10 ${
                hasError ? 'text-red-600 bg-white' : 'text-gray-800 bg-white'
              } ${!isStarted ? 'bg-gray-100 cursor-not-allowed' : ''}`}
              placeholder={isStarted ? "" : "Click START to begin typing"}
              spellCheck={false}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
            />
          </div>
        </div>

        {/* Start/Stop Button - Green */}
        <div className="flex justify-center mb-6">
          <Button
            onClick={handleStartStop}
            className={`px-12 py-6 text-xl ${
              isStarted 
                ? 'bg-red-600 hover:bg-red-700' 
                : 'bg-green-600 hover:bg-green-700'
            } text-white shadow-lg`}
          >
            {isStarted ? 'STOP' : 'START'}
          </Button>
        </div>

        {/* Info Card */}
        <Card className="bg-white/90 backdrop-blur">
          <CardContent className="pt-6">
            <div className="space-y-2 text-sm text-gray-600">
              <p>📝 <strong>Instructions:</strong></p>
              <ul className="ml-6 space-y-1">
                <li>• Click START to begin the exercise</li>
                <li>• Type the practice text exactly as shown</li>
                <li>• Each correct character increases your progress</li>
                <li>• Incorrect typing will turn the text red and increase errors</li>
                <li>• Complete 650 characters to finish the exercise</li>
                <li>• Copy-paste is disabled - keyboard input only</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}