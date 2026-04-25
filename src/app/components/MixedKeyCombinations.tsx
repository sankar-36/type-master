import { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ArrowLeft, Play, Square } from 'lucide-react';

interface MixedKeyCombinationsProps {
  letterType: 'lowercase' | 'uppercase' | 'mixed';
  onBack: () => void;
  onComplete: (results: MixedKeyResults) => void;
}

export interface MixedKeyResults {
  type: 'mixed-keys';
  letterType: 'lowercase' | 'uppercase' | 'mixed';
  timeElapsed: number;
  totalCharacters: number;
  correctCharacters: number;
  errorCount: number;
  accuracy: number;
  charactersPerMinute: number;
}

// Generate random mixed key letters based on type
const generateRandomText = (length: number, letterType: 'lowercase' | 'uppercase' | 'mixed'): string => {
  let letters = '';
  
  switch (letterType) {
    case 'lowercase':
      letters = 'abcdefghijklmnopqrstuvwxyz';
      break;
    case 'uppercase':
      letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      break;
    case 'mixed':
      letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
      break;
  }
  
  let result = '';
  for (let i = 0; i < length; i++) {
    if (i > 0 && i % 5 === 0) {
      result += ' '; // Add space every 5 characters for readability
    } else {
      result += letters[Math.floor(Math.random() * letters.length)];
    }
  }
  return result;
};

export function MixedKeyCombinations({ letterType, onBack, onComplete }: MixedKeyCombinationsProps) {
  const [practiceText] = useState(() => generateRandomText(500, letterType));
  const [isStarted, setIsStarted] = useState(false);
  const [currentInput, setCurrentInput] = useState('');
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [errorCount, setErrorCount] = useState(0);
  const [totalKeystrokes, setTotalKeystrokes] = useState(0);
  const [correctKeystrokes, setCorrectKeystrokes] = useState(0);
  const [hasError, setHasError] = useState(false);
  const [previousHadError, setPreviousHadError] = useState(false);
  
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const handleStart = () => {
    setIsStarted(true);
    setCurrentInput('');
    setTimeElapsed(0);
    setErrorCount(0);
    setTotalKeystrokes(0);
    setCorrectKeystrokes(0);
    setHasError(false);
    setPreviousHadError(false);
    
    const startTime = Date.now();
    timerRef.current = setInterval(() => {
      setTimeElapsed(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);
    
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleStop = () => {
    setIsStarted(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    // Calculate results
    const accuracy = totalKeystrokes > 0 ? (correctKeystrokes / totalKeystrokes) * 100 : 100;
    const cpm = timeElapsed > 0 ? Math.round((correctKeystrokes / timeElapsed) * 60) : 0;

    const results: MixedKeyResults = {
      type: 'mixed-keys',
      letterType,
      timeElapsed,
      totalCharacters: totalKeystrokes,
      correctCharacters: correctKeystrokes,
      errorCount,
      accuracy,
      charactersPerMinute: cpm,
    };

    onComplete(results);
  };

  const handleInputChange = (value: string) => {
    if (!isStarted) return;

    // Prevent paste
    if (value.length - currentInput.length > 1) {
      return;
    }

    if (value.length > currentInput.length) {
      // Character added
      setTotalKeystrokes(prev => prev + 1);
      
      const newChar = value[value.length - 1];
      const expectedChar = practiceText[value.length - 1];
      
      if (newChar === expectedChar) {
        setCorrectKeystrokes(prev => prev + 1);
      }
    }

    // Check if current input matches the target text
    const isCorrect = practiceText.startsWith(value);
    const currentHasError = !isCorrect && value.length > 0;
    
    setHasError(currentHasError);

    // Increment error count on transition from correct to error
    if (currentHasError && !previousHadError && value.length > currentInput.length) {
      setErrorCount(prev => prev + 1);
    }
    
    setPreviousHadError(currentHasError);

    // Check if completed
    if (value === practiceText) {
      handleStop();
      return;
    }

    // Don't allow input beyond target length
    if (value.length <= practiceText.length) {
      setCurrentInput(value);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Prevent paste
    if ((e.ctrlKey || e.metaKey) && (e.key === 'v' || e.key === 'V')) {
      e.preventDefault();
    }
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const accuracy = totalKeystrokes > 0 ? (correctKeystrokes / totalKeystrokes) * 100 : 100;
  const progress = practiceText.length > 0 ? Math.round((currentInput.length / practiceText.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl text-indigo-900">Mixed Key Combinations</h1>
          <Button 
            variant="outline" 
            onClick={onBack}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
        </div>

        {/* Timer and Stats - Top Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-6 shadow-lg">
            <div className="text-sm opacity-90 mb-1">Timer</div>
            <div className="text-3xl font-mono">{formatTime(timeElapsed)}</div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl p-6 shadow-lg">
            <div className="text-sm opacity-90 mb-1">Accuracy</div>
            <div className="text-3xl font-mono">{accuracy.toFixed(1)}%</div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl p-6 shadow-lg">
            <div className="text-sm opacity-90 mb-1">Progress</div>
            <div className="text-3xl font-mono">{progress}%</div>
          </div>

          <div className="bg-gradient-to-br from-red-500 to-red-600 text-white rounded-xl p-6 shadow-lg">
            <div className="text-sm opacity-90 mb-1">Errors</div>
            <div className="text-3xl font-mono">{errorCount}</div>
          </div>
        </div>

        {/* Practice Text Display - 30% of screen */}
        <Card className="mb-6 bg-gradient-to-br from-orange-400 to-orange-500 border-0 shadow-xl">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-sm text-white/90 mb-3">Practice Text</div>
              <div 
                className="text-white font-mono text-lg leading-relaxed bg-white/10 rounded-lg p-6 backdrop-blur-sm"
                style={{ maxHeight: '200px', overflowY: 'auto' }}
              >
                {practiceText.split('').map((char, idx) => (
                  <span
                    key={idx}
                    className={
                      idx < currentInput.length
                        ? currentInput[idx] === char
                          ? 'text-green-200'
                          : 'text-red-300 bg-red-900/30'
                        : idx === currentInput.length
                        ? 'bg-white/30'
                        : 'text-white'
                    }
                  >
                    {char}
                  </span>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Typing Input Area - 60% of screen */}
        <Card className="mb-6 border-4 border-black shadow-2xl">
          <CardContent className="p-0">
            <textarea
              ref={inputRef}
              value={currentInput}
              onChange={(e) => handleInputChange(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={!isStarted}
              className={`w-full p-8 text-2xl font-mono resize-none focus:outline-none rounded transition-colors ${
                hasError ? 'text-red-600 bg-red-50' : 'text-gray-800 bg-white'
              } ${!isStarted ? 'bg-gray-100 cursor-not-allowed' : ''}`}
              style={{ minHeight: '400px' }}
              placeholder={isStarted ? "Start typing here..." : "Click START to begin"}
              spellCheck={false}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
            />
          </CardContent>
        </Card>

        {/* Control Buttons */}
        <div className="flex justify-center gap-4 mb-6">
          {!isStarted ? (
            <Button
              onClick={handleStart}
              className="px-12 py-6 text-xl bg-green-600 hover:bg-green-700 text-white shadow-lg gap-3"
            >
              <Play className="w-6 h-6" />
              START
            </Button>
          ) : (
            <Button
              onClick={handleStop}
              className="px-12 py-6 text-xl bg-red-600 hover:bg-red-700 text-white shadow-lg gap-3"
            >
              <Square className="w-6 h-6" />
              STOP
            </Button>
          )}
        </div>

        {/* Instructions */}
        <Card className="bg-white/90 backdrop-blur">
          <CardContent className="pt-6">
            <div className="space-y-2 text-sm text-gray-600">
              <p className="text-lg mb-3">📝 <strong>Instructions</strong></p>
              <ul className="ml-6 space-y-2">
                <li>• Click <strong>START</strong> to begin the practice session</li>
                <li>• Type the random letters exactly as shown in the practice text</li>
                <li>• The text will highlight in <span className="text-green-600">green</span> for correct and <span className="text-red-600">red</span> for errors</li>
                <li>• Click <strong>STOP</strong> when you're done or complete all 500 characters</li>
                <li>• Your results will be displayed showing accuracy and speed</li>
                <li>• Copy-paste is disabled for fair practice</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}