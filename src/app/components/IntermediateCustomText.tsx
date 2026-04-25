import { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ArrowLeft, Play, Square } from 'lucide-react';

interface IntermediateCustomTextProps {
  onBack: () => void;
  onComplete: (results: CustomTextResults) => void;
}

export interface CustomTextResults {
  type: 'custom-text';
  timeElapsed: number;
  totalCharacters: number;
  correctCharacters: number;
  errorCount: number;
  accuracy: number;
  wordsPerMinute: number;
  customTextLength: number;
}

export function IntermediateCustomText({ onBack, onComplete }: IntermediateCustomTextProps) {
  const [mode, setMode] = useState<'input' | 'practice'>('input');
  const [customText, setCustomText] = useState('');
  const [practiceText, setPracticeText] = useState('');
  const [isStarted, setIsStarted] = useState(false);
  const [currentInput, setCurrentInput] = useState('');
  const [errorCount, setErrorCount] = useState(0);
  const [totalKeystrokes, setTotalKeystrokes] = useState(0);
  const [correctKeystrokes, setCorrectKeystrokes] = useState(0);
  const [hasError, setHasError] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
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

  const handleProceedToPractice = () => {
    if (customText.trim().length < 50) {
      alert('Please enter at least 50 characters of text.');
      return;
    }

    setPracticeText(customText.trim());
    setMode('practice');
  };

  const handleStart = () => {
    setIsStarted(true);
    setCurrentInput('');
    setErrorCount(0);
    setTotalKeystrokes(0);
    setCorrectKeystrokes(0);
    setHasError(false);
    setTimeElapsed(0);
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
    const wpm = timeElapsed > 0 ? Math.round((correctKeystrokes / 5) / (timeElapsed / 60)) : 0;

    const results: CustomTextResults = {
      type: 'custom-text',
      timeElapsed,
      totalCharacters: totalKeystrokes,
      correctCharacters: correctKeystrokes,
      errorCount,
      accuracy,
      wordsPerMinute: wpm,
      customTextLength: practiceText.length,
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

  const accuracy = totalKeystrokes > 0
    ? (correctKeystrokes / totalKeystrokes) * 100
    : 100;

  const progress = practiceText.length > 0
    ? Math.round((currentInput.length / practiceText.length) * 100)
    : 0;

  const handleBackClick = () => {
    if (mode === 'practice') {
      if (isStarted) {
        handleStop();
      }
      setMode('input');
      setCurrentInput('');
      setErrorCount(0);
      setTotalKeystrokes(0);
      setCorrectKeystrokes(0);
    } else {
      onBack();
    }
  };

  // Input Mode
  if (mode === 'input') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl text-orange-900">Custom Text Practice</h1>
            <Button
              variant="outline"
              onClick={onBack}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          </div>

          {/* Custom Text Input Card */}
          <Card className="bg-white/95 backdrop-blur shadow-xl mb-6">
            <CardContent className="pt-6">
              <div className="mb-4">
                <label className="block text-lg mb-2 text-gray-700">
                  Enter your custom practice text:
                </label>
                <textarea
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  className="w-full h-64 p-4 text-lg border-2 border-orange-300 rounded-lg focus:outline-none focus:border-orange-500 resize-none"
                  placeholder="Type or paste your custom text here (minimum 50 characters)..."
                  spellCheck={false}
                />
                <div className="mt-2 text-sm text-gray-600">
                  Current length: <span className={customText.trim().length >= 50 ? 'text-green-600 font-semibold' : 'text-orange-600'}>{customText.trim().length}</span> characters
                  {customText.trim().length < 50 && <span className="text-orange-600"> (minimum 50 required)</span>}
                </div>
              </div>

              <Button
                onClick={handleProceedToPractice}
                disabled={customText.trim().length < 50}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white text-lg py-6 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                Proceed to Practice
              </Button>
            </CardContent>
          </Card>

          {/* Info Card */}
          <Card className="bg-white/90 backdrop-blur">
            <CardContent className="pt-6">
              <div className="space-y-2 text-sm text-gray-600">
                <p className="text-lg mb-3">📝 <strong>Instructions</strong></p>
                <ul className="ml-6 space-y-2">
                  <li>• Enter your own custom text (minimum 50 characters)</li>
                  <li>• You can paste text from anywhere or type it manually</li>
                  <li>• Click "Proceed to Practice" when ready to start typing practice</li>
                  <li>• The system will track your speed, accuracy, and errors</li>
                  <li>• Complete the entire text to see your results</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Practice Mode
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl text-orange-900">Custom Text Practice</h1>
          <Button
            variant="outline"
            onClick={handleBackClick}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Text Input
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

        {/* Practice Text Display */}
        <Card className="mb-6 bg-gradient-to-br from-orange-400 to-orange-500 border-0 shadow-xl">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-sm text-white/90 mb-3">Your Custom Text</div>
              <div
                className="text-white font-mono text-base leading-relaxed bg-white/10 rounded-lg p-6 backdrop-blur-sm text-left"
                style={{ maxHeight: '250px', overflowY: 'auto' }}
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

        {/* Typing Input Area */}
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
                <li>• Click <strong>START</strong> to begin typing your custom text</li>
                <li>• Type the text exactly as shown above</li>
                <li>• The text will highlight in <span className="text-green-600">green</span> for correct and <span className="text-red-600">red</span> for errors</li>
                <li>• Click <strong>STOP</strong> when you're done or complete the entire text</li>
                <li>• Your WPM (Words Per Minute) will be calculated based on your performance</li>
                <li>• Copy-paste is disabled during practice</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
