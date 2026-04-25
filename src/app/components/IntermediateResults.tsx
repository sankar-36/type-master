import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Home, RotateCcw, Trophy, Target, Clock, AlertCircle, Zap } from 'lucide-react';
import { MixedKeyResults } from './MixedKeyCombinations';
import { ParagraphResults } from './ParagraphPractice';
import { WPMResults } from './WordsPerMinute';
import { CustomTextResults } from './IntermediateCustomText';

type IntermediateResultsType = MixedKeyResults | ParagraphResults | WPMResults | CustomTextResults;

interface IntermediateResultsProps {
  results: IntermediateResultsType;
  onTryAgain: () => void;
  onBackToHome: () => void;
}

export function IntermediateResults({ results, onTryAgain, onBackToHome }: IntermediateResultsProps) {
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getPerformanceLevel = (accuracy: number): { label: string; color: string; icon: string } => {
    if (accuracy >= 98) return { label: 'Excellent', color: 'text-green-600', icon: '🌟' };
    if (accuracy >= 95) return { label: 'Great', color: 'text-blue-600', icon: '⭐' };
    if (accuracy >= 90) return { label: 'Good', color: 'text-yellow-600', icon: '👍' };
    if (accuracy >= 80) return { label: 'Fair', color: 'text-orange-600', icon: '💪' };
    return { label: 'Needs Practice', color: 'text-red-600', icon: '📚' };
  };

  const performance = getPerformanceLevel(results.accuracy);

  const renderMixedKeyResults = (data: MixedKeyResults) => (
    <>
      <div className="mb-6 text-center">
        <div className="inline-block bg-gradient-to-r from-blue-100 to-indigo-100 px-6 py-3 rounded-full border-2 border-blue-300">
          <span className="text-sm text-gray-600">Practice Type: </span>
          <span className="font-semibold text-blue-700">
            {data.letterType === 'lowercase' && '🔤 Small Letters Only (a-z)'}
            {data.letterType === 'uppercase' && '🔠 Capital Letters Only (A-Z)'}
            {data.letterType === 'mixed' && '🔡 Mixed Small & Capital Letters'}
          </span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-700">
              <Clock className="w-5 h-5" />
              Time & Speed
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Time Elapsed:</span>
              <span className="text-2xl font-mono">{formatTime(data.timeElapsed)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Characters/Min:</span>
              <span className="text-2xl font-mono text-blue-600">{data.charactersPerMinute}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-700">
              <Target className="w-5 h-5" />
              Accuracy
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Accuracy:</span>
              <span className={`text-3xl font-mono ${performance.color}`}>
                {data.accuracy.toFixed(1)}%
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Performance:</span>
              <span className={`text-lg font-semibold ${performance.color}`}>
                {performance.icon} {performance.label}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white/90 backdrop-blur mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            Detailed Statistics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Total Characters</div>
              <div className="text-2xl font-mono">{data.totalCharacters}</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Correct Characters</div>
              <div className="text-2xl font-mono text-green-600">{data.correctCharacters}</div>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Errors</div>
              <div className="text-2xl font-mono text-red-600">{data.errorCount}</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );

  const renderParagraphResults = (data: ParagraphResults) => (
    <>
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-700">
              <Zap className="w-5 h-5" />
              Typing Speed
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Words Per Minute:</span>
              <span className="text-3xl font-mono text-green-600">{data.wordsPerMinute}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Time Taken:</span>
              <span className="text-2xl font-mono">{formatTime(data.timeElapsed)}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-700">
              <Target className="w-5 h-5" />
              Accuracy
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Accuracy:</span>
              <span className={`text-3xl font-mono ${performance.color}`}>
                {data.accuracy.toFixed(1)}%
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Performance:</span>
              <span className={`text-lg font-semibold ${performance.color}`}>
                {performance.icon} {performance.label}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white/90 backdrop-blur mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            Detailed Statistics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Word Count</div>
              <div className="text-2xl font-mono text-purple-600">{data.wordCount}</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Total Characters</div>
              <div className="text-2xl font-mono">{data.totalCharacters}</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Correct Characters</div>
              <div className="text-2xl font-mono text-green-600">{data.correctCharacters}</div>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Errors</div>
              <div className="text-2xl font-mono text-red-600">{data.errorCount}</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );

  const renderWPMResults = (data: WPMResults) => (
    <>
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-purple-700">
              <Zap className="w-5 h-5" />
              WPM Score
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Net WPM:</span>
              <span className="text-4xl font-mono text-purple-600">{data.wpm}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Raw WPM:</span>
              <span className="text-2xl font-mono text-gray-500">{data.rawWpm}</span>
            </div>
            <div className="text-xs text-gray-500 mt-2">
              Net WPM accounts for accuracy
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-700">
              <Target className="w-5 h-5" />
              Accuracy
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Accuracy:</span>
              <span className={`text-3xl font-mono ${performance.color}`}>
                {data.accuracy.toFixed(1)}%
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Performance:</span>
              <span className={`text-lg font-semibold ${performance.color}`}>
                {performance.icon} {performance.label}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white/90 backdrop-blur mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Test Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6 mb-4">
            <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
              <span className="text-gray-600">Time Limit:</span>
              <span className="text-xl font-mono">{data.timeLimit} min</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
              <span className="text-gray-600">Time Used:</span>
              <span className="text-xl font-mono">{formatTime(data.timeUsed)}</span>
            </div>
          </div>
          
          <div className="grid md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Total Words</div>
              <div className="text-2xl font-mono text-purple-600">{data.totalWordsTyped}</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Correct Words</div>
              <div className="text-2xl font-mono text-green-600">{data.correctWords}</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Characters Typed</div>
              <div className="text-2xl font-mono">{data.totalCharacters}</div>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Errors</div>
              <div className="text-2xl font-mono text-red-600">{data.errorCount}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200 mb-8">
        <CardContent className="pt-6">
          <div className="text-center">
            <p className="text-sm text-gray-700 mb-2">
              <strong>📊 WPM Calculation:</strong>
            </p>
            <p className="text-xs text-gray-600">
              Net WPM = (Correct Words ÷ Time in Minutes) | Raw WPM = (Total Words ÷ Time in Minutes)
            </p>
          </div>
        </CardContent>
      </Card>
    </>
  );

  const renderCustomTextResults = (data: CustomTextResults) => (
    <>
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-orange-700">
              <Zap className="w-5 h-5" />
              Typing Speed
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Words Per Minute:</span>
              <span className="text-3xl font-mono text-orange-600">{data.wordsPerMinute}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Time Taken:</span>
              <span className="text-2xl font-mono">{formatTime(data.timeElapsed)}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-700">
              <Target className="w-5 h-5" />
              Accuracy
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Accuracy:</span>
              <span className={`text-3xl font-mono ${performance.color}`}>
                {data.accuracy.toFixed(1)}%
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Performance:</span>
              <span className={`text-lg font-semibold ${performance.color}`}>
                {performance.icon} {performance.label}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white/90 backdrop-blur mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            Detailed Statistics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Custom Text Length</div>
              <div className="text-2xl font-mono text-orange-600">{data.customTextLength}</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Total Characters</div>
              <div className="text-2xl font-mono">{data.totalCharacters}</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Correct Characters</div>
              <div className="text-2xl font-mono text-green-600">{data.correctCharacters}</div>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Errors</div>
              <div className="text-2xl font-mono text-red-600">{data.errorCount}</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );

  const getTitle = () => {
    switch (results.type) {
      case 'mixed-keys':
        return 'Mixed Key Combinations Results';
      case 'paragraph':
        return 'Paragraph Practice Results';
      case 'wpm':
        return 'WPM Test Results';
      case 'custom-text':
        return 'Custom Text Practice Results';
      default:
        return 'Practice Results';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full mb-4 shadow-lg">
            <Trophy className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl text-indigo-900 mb-2">{getTitle()}</h1>
          <p className="text-lg text-gray-600">Congratulations on completing the practice!</p>
        </div>

        {/* Results Content */}
        {results.type === 'mixed-keys' && renderMixedKeyResults(results)}
        {results.type === 'paragraph' && renderParagraphResults(results)}
        {results.type === 'wpm' && renderWPMResults(results)}
        {results.type === 'custom-text' && renderCustomTextResults(results)}

        {/* Tips Section */}
        <Card className="bg-gradient-to-br from-indigo-50 to-blue-100 border-indigo-200 mb-8">
          <CardContent className="pt-6">
            <div className="space-y-3">
              <p className="text-center mb-4">
                <strong className="text-indigo-700">💡 Tips for Improvement:</strong>
              </p>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
                <div className="flex gap-2">
                  <span>•</span>
                  <span>Practice regularly to build muscle memory</span>
                </div>
                <div className="flex gap-2">
                  <span>•</span>
                  <span>Focus on accuracy before speed</span>
                </div>
                <div className="flex gap-2">
                  <span>•</span>
                  <span>Maintain proper posture while typing</span>
                </div>
                <div className="flex gap-2">
                  <span>•</span>
                  <span>Take breaks to avoid fatigue</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={onTryAgain}
            className="px-8 py-6 text-lg bg-green-600 hover:bg-green-700 text-white gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Try Again
          </Button>
          <Button
            onClick={onBackToHome}
            variant="outline"
            className="px-8 py-6 text-lg gap-2"
          >
            <Home className="w-5 h-5" />
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}