import { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ArrowLeft, Play, Clock, AlertCircle } from 'lucide-react';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface WordsPerMinuteProps {
  onBack: () => void;
  onComplete: (results: WPMResults) => void;
}

export interface WPMResults {
  type: 'wpm';
  timeLimit: number;
  timeUsed: number;
  totalWordsTyped: number;
  correctWords: number;
  totalCharacters: number;
  correctCharacters: number;
  errorCount: number;
  accuracy: number;
  wpm: number;
  rawWpm: number;
}

// Fixed 100-word paragraph for WPM test
const WPM_TEST_PARAGRAPH = "The ability to type quickly and accurately is an essential skill in today's digital world. Whether you're a student writing essays, a professional composing emails, or a writer crafting stories, efficient typing can save you countless hours. Regular practice is the key to improvement. As you type more frequently, your fingers develop muscle memory, allowing them to find the right keys without conscious thought. This automaticity frees your mind to focus on the content rather than the mechanics of typing. Speed is important, but accuracy should never be sacrificed for it.";

export function WordsPerMinute({ onBack, onComplete }: WordsPerMinuteProps) {
  const [setupMode, setSetupMode] = useState(true);
  const [timeLimit, setTimeLimit] = useState<number>(1); // in minutes
  const [isStarted, setIsStarted] = useState(false);
  const [currentInput, setCurrentInput] = useState('');
  const [timeRemaining, setTimeRemaining] = useState(0);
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

  useEffect(() => {
    if (timeRemaining === 0 && isStarted) {
      handleTimeUp();
    }
  }, [timeRemaining, isStarted]);

  const handleSetupComplete = () => {
    if (timeLimit < 1 || timeLimit > 60) {
      alert('Please select a time between 1 and 60 minutes');
      return;
    }
    
    setSetupMode(false);
    setTimeRemaining(timeLimit * 60); // Convert to seconds
  };

  const handleStart = () => {
    setIsStarted(true);
    setCurrentInput('');
    setErrorCount(0);
    setTotalKeystrokes(0);
    setCorrectKeystrokes(0);
    setHasError(false);
    setPreviousHadError(false);
    
    // Start countdown timer
    timerRef.current = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleTimeUp = () => {
    setIsStarted(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    calculateAndShowResults(timeLimit * 60);
  };

  const calculateAndShowResults = (timeUsedSeconds: number) => {
    // Calculate words typed (5 characters = 1 word)
    const totalWordsTyped = Math.floor(totalKeystrokes / 5);
    const correctWords = Math.floor(correctKeystrokes / 5);
    
    // Calculate accuracy
    const accuracy = totalKeystrokes > 0 ? (correctKeystrokes / totalKeystrokes) * 100 : 100;
    
    // Calculate WPM (net WPM accounting for errors)
    const timeInMinutes = timeUsedSeconds / 60;
    const rawWpm = timeInMinutes > 0 ? Math.round(totalWordsTyped / timeInMinutes) : 0;
    const wpm = timeInMinutes > 0 ? Math.round((correctWords / timeInMinutes)) : 0;

    const results: WPMResults = {
      type: 'wpm',
      timeLimit: timeLimit,
      timeUsed: timeUsedSeconds,
      totalWordsTyped,
      correctWords,
      totalCharacters: totalKeystrokes,
      correctCharacters: correctKeystrokes,
      errorCount,
      accuracy,
      wpm,
      rawWpm,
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
      const expectedChar = WPM_TEST_PARAGRAPH[value.length - 1];
      
      if (newChar === expectedChar) {
        setCorrectKeystrokes(prev => prev + 1);
      }
    }

    // Check if current input matches the target text
    const isCorrect = WPM_TEST_PARAGRAPH.startsWith(value);
    const currentHasError = !isCorrect && value.length > 0;
    
    setHasError(currentHasError);

    // Increment error count on transition from correct to error
    if (currentHasError && !previousHadError && value.length > currentInput.length) {
      setErrorCount(prev => prev + 1);
    }
    
    setPreviousHadError(currentHasError);

    // Check if completed the paragraph
    if (value === WPM_TEST_PARAGRAPH) {
      // User completed early
      setIsStarted(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      const timeUsed = (timeLimit * 60) - timeRemaining;
      calculateAndShowResults(timeUsed);
      return;
    }

    // Don't allow input beyond target length
    if (value.length <= WPM_TEST_PARAGRAPH.length) {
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
  const progress = WPM_TEST_PARAGRAPH.length > 0 ? Math.round((currentInput.length / WPM_TEST_PARAGRAPH.length) * 100) : 0;
  const currentWpm = timeRemaining < (timeLimit * 60) 
    ? Math.round((correctKeystrokes / 5) / ((timeLimit * 60 - timeRemaining) / 60))
    : 0;

  // Setup screen
  if (setupMode) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-violet-100 p-4 md:p-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl text-violet-900">WPM Test Setup</h1>
            <Button 
              variant="outline" 
              onClick={onBack}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          </div>

          <Card className="bg-white/95 backdrop-blur shadow-xl">
            <CardContent className="pt-8 pb-8">
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                  <Clock className="w-8 h-8 text-purple-600" />
                </div>
              </div>

              <h2 className="text-2xl text-center mb-8 text-gray-800">Configure Your WPM Test</h2>

              <div className="space-y-6">
                <div>
                  <Label htmlFor="timeLimit" className="text-lg mb-3 block">
                    Select Time Limit (minutes)
                  </Label>
                  <Select
                    value={timeLimit.toString()}
                    onValueChange={(value) => setTimeLimit(parseInt(value))}
                  >
                    <SelectTrigger className="text-xl p-6">
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 10, 15, 20, 30, 45, 60].map((min) => (
                        <SelectItem key={min} value={min.toString()} className="text-lg">
                          {min} {min === 1 ? 'minute' : 'minutes'}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {[1, 2, 3, 5, 10, 15].map((min) => (
                    <Button
                      key={min}
                      onClick={() => setTimeLimit(min)}
                      variant={timeLimit === min ? "default" : "outline"}
                      className={timeLimit === min ? "bg-purple-600 hover:bg-purple-700" : ""}
                    >
                      {min} min
                    </Button>
                  ))}
                </div>

                <Button
                  onClick={handleSetupComplete}
                  className="w-full py-6 text-xl bg-purple-600 hover:bg-purple-700 text-white"
                >
                  Start WPM Test
                </Button>
              </div>

              <div className="mt-8 space-y-4">
                <div className="p-4 bg-purple-50 rounded-lg">
                  <p className="text-sm text-gray-700">
                    <strong>📊 About WPM Test:</strong>
                  </p>
                  <ul className="mt-2 ml-4 text-sm text-gray-600 space-y-1">
                    <li>• Fixed 100-word paragraph</li>
                    <li>• Type as much as you can within the time limit</li>
                    <li>• WPM = (Characters typed ÷ 5) ÷ Minutes</li>
                    <li>• Accuracy affects your final WPM score</li>
                  </ul>
                </div>

                <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                  <div className="flex gap-2">
                    <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-amber-800">
                      <strong>Note:</strong> The timer will count down. Complete as much of the paragraph 
                      as possible before time runs out!
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Test screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-violet-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl text-violet-900">WPM Test ({timeLimit} minute{timeLimit !== 1 ? 's' : ''})</h1>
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
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <div className={`bg-gradient-to-br ${
            timeRemaining <= 10 ? 'from-red-500 to-red-600 animate-pulse' : 'from-blue-500 to-blue-600'
          } text-white rounded-xl p-6 shadow-lg`}>
            <div className="text-sm opacity-90 mb-1">Time Left</div>
            <div className="text-3xl font-mono">{formatTime(timeRemaining)}</div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl p-6 shadow-lg">
            <div className="text-sm opacity-90 mb-1">Accuracy</div>
            <div className="text-3xl font-mono">{accuracy.toFixed(1)}%</div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl p-6 shadow-lg">
            <div className="text-sm opacity-90 mb-1">Progress</div>
            <div className="text-3xl font-mono">{progress}%</div>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-xl p-6 shadow-lg">
            <div className="text-sm opacity-90 mb-1">Current WPM</div>
            <div className="text-3xl font-mono">{currentWpm}</div>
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
              <div className="text-sm text-white/90 mb-3">Test Paragraph (100 words)</div>
              <div 
                className="text-white font-mono text-base leading-relaxed bg-white/10 rounded-lg p-6 backdrop-blur-sm text-left"
                style={{ maxHeight: '250px', overflowY: 'auto' }}
              >
                {WPM_TEST_PARAGRAPH.split('').map((char, idx) => (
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
              className={`w-full p-8 text-xl font-mono resize-none focus:outline-none rounded transition-colors ${
                hasError ? 'text-red-600 bg-red-50' : 'text-gray-800 bg-white'
              } ${!isStarted ? 'bg-gray-100 cursor-not-allowed' : ''}`}
              style={{ minHeight: '450px' }}
              placeholder={isStarted ? "Start typing here..." : "Click START to begin the test"}
              spellCheck={false}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
            />
          </CardContent>
        </Card>

        {/* Control Button */}
        <div className="flex justify-center gap-4 mb-6">
          {!isStarted && (
            <Button
              onClick={handleStart}
              className="px-12 py-6 text-xl bg-purple-600 hover:bg-purple-700 text-white shadow-lg gap-3"
            >
              <Play className="w-6 h-6" />
              START TEST
            </Button>
          )}
        </div>

        {/* Instructions */}
        <Card className="bg-white/90 backdrop-blur">
          <CardContent className="pt-6">
            <div className="space-y-2 text-sm text-gray-600">
              <p className="text-lg mb-3">⏱️ <strong>WPM Test Instructions</strong></p>
              <ul className="ml-6 space-y-2">
                <li>• Click <strong>START TEST</strong> to begin the countdown</li>
                <li>• Type the 100-word paragraph as quickly and accurately as possible</li>
                <li>• The timer counts down from your selected time limit</li>
                <li>• Try to complete the paragraph before time runs out</li>
                <li>• Your WPM (Words Per Minute) is calculated in real-time</li>
                <li>• Errors reduce your effective WPM score</li>
                <li>• The test ends when time runs out or you complete the paragraph</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
