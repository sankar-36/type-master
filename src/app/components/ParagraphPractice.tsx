import { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ArrowLeft, Play, Square, Settings } from 'lucide-react';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface ParagraphPracticeProps {
  onBack: () => void;
  onComplete: (results: ParagraphResults) => void;
}

export interface ParagraphResults {
  type: 'paragraph';
  timeElapsed: number;
  wordCount: number;
  totalCharacters: number;
  correctCharacters: number;
  errorCount: number;
  accuracy: number;
  wordsPerMinute: number;
}

// Generate a paragraph with specified word count
const generateParagraph = (wordCount: number): string => {
  const sentences = [
    "The quick brown fox jumps over the lazy dog near the riverbank.",
    "She sells seashells by the seashore during summer vacation.",
    "A journey of a thousand miles begins with a single step forward.",
    "Technology has revolutionized the way we communicate and work today.",
    "Learning to type efficiently can significantly boost your productivity.",
    "Practice makes perfect when developing any new skill or habit.",
    "The early bird catches the worm before sunrise each morning.",
    "Knowledge is power in the modern information age we live in.",
    "Reading books expands your vocabulary and improves writing skills.",
    "Exercise regularly to maintain good health and mental wellbeing.",
    "Time management is crucial for achieving success in any field.",
    "Creative thinking helps solve complex problems in innovative ways.",
    "Education opens doors to countless opportunities and career paths.",
    "Patience and persistence are essential qualities for personal growth.",
    "Effective communication is the foundation of strong relationships.",
    "Innovation drives progress and shapes the future of humanity.",
    "Hard work and dedication lead to remarkable achievements over time.",
    "Collaboration brings diverse perspectives together for better outcomes.",
    "Continuous learning keeps your mind sharp and adaptable to change.",
    "Setting clear goals provides direction and motivation for success.",
  ];

  let paragraph = '';
  let currentWordCount = 0;

  while (currentWordCount < wordCount) {
    const sentence = sentences[Math.floor(Math.random() * sentences.length)];
    const wordsInSentence = sentence.split(' ').length;
    
    if (currentWordCount + wordsInSentence <= wordCount) {
      paragraph += (paragraph ? ' ' : '') + sentence;
      currentWordCount += wordsInSentence;
    } else {
      // Add remaining words from a sentence
      const words = sentence.split(' ');
      const remainingWords = wordCount - currentWordCount;
      paragraph += (paragraph ? ' ' : '') + words.slice(0, remainingWords).join(' ');
      currentWordCount = wordCount;
    }
  }

  return paragraph;
};

export function ParagraphPractice({ onBack, onComplete }: ParagraphPracticeProps) {
  const [setupMode, setSetupMode] = useState(true);
  const [wordCount, setWordCount] = useState<number>(100);
  const [practiceText, setPracticeText] = useState('');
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

  const handleSetupComplete = () => {
    if (wordCount < 10) {
      alert('Please enter at least 10 words');
      return;
    }
    if (wordCount > 500) {
      alert('Maximum 500 words allowed');
      return;
    }
    
    const text = generateParagraph(wordCount);
    setPracticeText(text);
    setSetupMode(false);
  };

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
    const wpm = timeElapsed > 0 ? Math.round((correctKeystrokes / 5) / (timeElapsed / 60)) : 0;

    const results: ParagraphResults = {
      type: 'paragraph',
      timeElapsed,
      wordCount,
      totalCharacters: totalKeystrokes,
      correctCharacters: correctKeystrokes,
      errorCount,
      accuracy,
      wordsPerMinute: wpm,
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

  // Setup screen
  if (setupMode) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4 md:p-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl text-emerald-900">Paragraph Practice Setup</h1>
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
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <Settings className="w-8 h-8 text-green-600" />
                </div>
              </div>

              <h2 className="text-2xl text-center mb-8 text-gray-800">Configure Your Practice</h2>

              <div className="space-y-6">
                <div>
                  <Label htmlFor="wordCount" className="text-lg mb-2 block">
                    How many words do you want to practice?
                  </Label>
                  <Input
                    id="wordCount"
                    type="number"
                    min={10}
                    max={500}
                    value={wordCount}
                    onChange={(e) => setWordCount(parseInt(e.target.value) || 0)}
                    className="text-2xl text-center p-6"
                    placeholder="Enter word count"
                  />
                  <p className="text-sm text-gray-500 mt-2 text-center">
                    Choose between 10 and 500 words
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {[50, 100, 150, 200, 300, 500].map((count) => (
                    <Button
                      key={count}
                      onClick={() => setWordCount(count)}
                      variant={wordCount === count ? "default" : "outline"}
                      className={wordCount === count ? "bg-green-600 hover:bg-green-700" : ""}
                    >
                      {count} words
                    </Button>
                  ))}
                </div>

                <Button
                  onClick={handleSetupComplete}
                  className="w-full py-6 text-xl bg-green-600 hover:bg-green-700 text-white"
                >
                  Generate Paragraph
                </Button>
              </div>

              <div className="mt-8 p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-gray-600">
                  <strong>💡 Tip:</strong> A paragraph will be automatically generated with {wordCount} words. 
                  You'll practice typing complete sentences to improve your natural typing flow.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Practice screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl text-emerald-900">Paragraph Practice ({wordCount} words)</h1>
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
              <div className="text-sm text-white/90 mb-3">Practice Paragraph</div>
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
                <li>• Click <strong>START</strong> to begin typing the paragraph</li>
                <li>• Type the complete sentences exactly as shown</li>
                <li>• The text will highlight in <span className="text-green-600">green</span> for correct and <span className="text-red-600">red</span> for errors</li>
                <li>• Click <strong>STOP</strong> when you're done or complete the entire paragraph</li>
                <li>• Your WPM (Words Per Minute) will be calculated based on your performance</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
