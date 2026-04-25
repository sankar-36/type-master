import { useState, useEffect, useRef, KeyboardEvent } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Clock, RotateCcw, Home } from 'lucide-react';

interface TypingPracticeProps {
  onComplete: (results: TestResults) => void;
  onBackToHome: () => void;
}

export interface TestResults {
  wpm: number;
  accuracy: number;
  totalChars: number;
  correctChars: number;
  errorChars: number;
  timeElapsed: number;
}

// Sample text passages for practice
const sampleTexts = [
  "The quick brown fox jumps over the lazy dog. This sentence contains every letter of the alphabet and is perfect for typing practice. Practice makes perfect, and consistent effort will improve your skills over time.",
  "Technology has revolutionized the way we communicate and work. From smartphones to cloud computing, innovation continues to shape our daily lives. Learning to type efficiently is an essential skill in the modern digital world.",
  "Education is the foundation of personal and professional growth. By dedicating time to practice and learning new skills, you invest in your future success. Typing proficiency can significantly boost your productivity and career opportunities.",
  "The art of programming requires both logical thinking and creative problem-solving. Every line of code you write brings you closer to mastering this valuable skill. Regular practice and patience are key to becoming a proficient developer.",
  "Effective communication is crucial in both personal and professional settings. The ability to express your thoughts clearly and efficiently can open many doors. Developing strong typing skills enhances your ability to communicate in the digital age.",
];

export function TypingPractice({ onComplete, onBackToHome }: TypingPracticeProps) {
  const [targetText, setTargetText] = useState('');
  const [userInput, setUserInput] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Select a random text on component mount
    const randomText = sampleTexts[Math.floor(Math.random() * sampleTexts.length)];
    setTargetText(randomText);
    
    // Focus on input
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    // Check if test is complete
    if (userInput.length === targetText.length && targetText.length > 0) {
      setIsComplete(true);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      calculateResults();
    }
  }, [userInput, targetText]);

  const handleInputChange = (value: string) => {
    // Start timer on first character
    if (value.length === 1 && startTime === null) {
      const now = Date.now();
      setStartTime(now);
      
      // Start interval timer
      timerRef.current = setInterval(() => {
        setTimeElapsed((Date.now() - now) / 1000);
      }, 100);
    }

    // Only allow input up to target text length
    if (value.length <= targetText.length) {
      setUserInput(value);
    }
  };

  const calculateResults = () => {
    const correctChars = userInput.split('').filter((char, index) => char === targetText[index]).length;
    const errorChars = userInput.length - correctChars;
    const accuracy = (correctChars / targetText.length) * 100;
    
    // Calculate WPM (assuming average word length of 5 characters)
    const timeInMinutes = timeElapsed / 60;
    const wordsTyped = userInput.length / 5;
    const wpm = timeInMinutes > 0 ? Math.round(wordsTyped / timeInMinutes) : 0;

    const results: TestResults = {
      wpm,
      accuracy: Math.round(accuracy * 10) / 10,
      totalChars: targetText.length,
      correctChars,
      errorChars,
      timeElapsed: Math.round(timeElapsed * 10) / 10,
    };

    onComplete(results);
  };

  const handleReset = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    const randomText = sampleTexts[Math.floor(Math.random() * sampleTexts.length)];
    setTargetText(randomText);
    setUserInput('');
    setStartTime(null);
    setTimeElapsed(0);
    setIsComplete(false);
    
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  };

  const getCharacterClass = (index: number): string => {
    if (index >= userInput.length) {
      return 'text-gray-400';
    }
    
    return userInput[index] === targetText[index] 
      ? 'text-green-600 bg-green-50' 
      : 'text-red-600 bg-red-50';
  };

  const correctChars = userInput.split('').filter((char, index) => char === targetText[index]).length;
  const currentAccuracy = userInput.length > 0 
    ? Math.round((correctChars / userInput.length) * 100) 
    : 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl text-indigo-900">Typing Practice</h1>
          <Button 
            variant="outline" 
            onClick={onBackToHome}
            className="gap-2"
          >
            <Home className="w-4 h-4" />
            Home
          </Button>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Card className="bg-white/90 backdrop-blur">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-1">
                <Clock className="w-4 h-4 text-blue-600" />
                <p className="text-sm text-gray-600">Time</p>
              </div>
              <p className="text-2xl">{timeElapsed.toFixed(1)}s</p>
            </CardContent>
          </Card>

          <Card className="bg-white/90 backdrop-blur">
            <CardContent className="pt-6">
              <p className="text-sm text-gray-600 mb-1">Accuracy</p>
              <p className="text-2xl text-green-600">{currentAccuracy}%</p>
            </CardContent>
          </Card>

          <Card className="bg-white/90 backdrop-blur">
            <CardContent className="pt-6">
              <p className="text-sm text-gray-600 mb-1">Progress</p>
              <p className="text-2xl text-purple-600">
                {userInput.length}/{targetText.length}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/90 backdrop-blur">
            <CardContent className="pt-6">
              <p className="text-sm text-gray-600 mb-1">Errors</p>
              <p className="text-2xl text-red-600">{userInput.length - correctChars}</p>
            </CardContent>
          </Card>
        </div>

        {/* Text Display */}
        <Card className="bg-white/95 backdrop-blur mb-6">
          <CardHeader>
            <CardTitle>Type the following text:</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="p-6 bg-gray-50 rounded-lg font-mono text-lg leading-relaxed border-2 border-gray-200">
              {targetText.split('').map((char, index) => (
                <span 
                  key={index} 
                  className={`${getCharacterClass(index)} transition-colors`}
                >
                  {char}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Input Area */}
        <Card className="bg-white/95 backdrop-blur mb-6">
          <CardHeader>
            <CardTitle>Your typing:</CardTitle>
          </CardHeader>
          <CardContent>
            <textarea
              ref={inputRef}
              value={userInput}
              onChange={(e) => handleInputChange(e.target.value)}
              className="w-full p-6 bg-white rounded-lg font-mono text-lg leading-relaxed border-2 border-indigo-300 focus:border-indigo-500 focus:outline-none resize-none"
              rows={6}
              placeholder="Start typing here... The timer will start automatically!"
              disabled={isComplete}
            />
          </CardContent>
        </Card>

        {/* Action Button */}
        <div className="flex justify-center">
          <Button 
            onClick={handleReset}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-6 text-lg gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            New Test
          </Button>
        </div>

        {/* Instructions */}
        <Card className="bg-white/80 backdrop-blur mt-6">
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600 text-center">
              💡 Tip: Focus on accuracy over speed. The timer starts when you type your first character.
              Green highlights indicate correct characters, red indicates errors.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
