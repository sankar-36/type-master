import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Trophy, Target, Clock, Zap, CheckCircle, XCircle, Home } from 'lucide-react';
import { TestResults } from './TypingPractice';

interface ResultsSummaryProps {
  results: TestResults;
  onTryAgain: () => void;
  onBackToHome: () => void;
}

export function ResultsSummary({ results, onTryAgain, onBackToHome }: ResultsSummaryProps) {
  const getPerformanceLevel = () => {
    if (results.wpm >= 60 && results.accuracy >= 95) {
      return { level: 'Excellent!', color: 'text-green-600', icon: '🏆' };
    } else if (results.wpm >= 40 && results.accuracy >= 85) {
      return { level: 'Great Job!', color: 'text-blue-600', icon: '🎉' };
    } else if (results.wpm >= 25 && results.accuracy >= 75) {
      return { level: 'Good Progress!', color: 'text-purple-600', icon: '👍' };
    } else {
      return { level: 'Keep Practicing!', color: 'text-orange-600', icon: '💪' };
    }
  };

  const getFeedback = () => {
    const feedback = [];
    
    if (results.accuracy >= 95) {
      feedback.push('Your accuracy is excellent! You have great attention to detail.');
    } else if (results.accuracy >= 85) {
      feedback.push('Good accuracy! Focus on maintaining this while increasing speed.');
    } else {
      feedback.push('Work on accuracy first. Slow down and focus on typing correctly.');
    }

    if (results.wpm >= 60) {
      feedback.push('Outstanding typing speed! You\'re in the professional range.');
    } else if (results.wpm >= 40) {
      feedback.push('Great typing speed! With more practice, you can reach expert level.');
    } else if (results.wpm >= 25) {
      feedback.push('Your speed is improving. Keep practicing daily to see faster results.');
    } else {
      feedback.push('Start by focusing on the home row keys and proper finger placement.');
    }

    return feedback;
  };

  const performance = getPerformanceLevel();
  const feedback = getFeedback();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">{performance.icon}</div>
          <h1 className={`text-4xl mb-2 ${performance.color}`}>
            {performance.level}
          </h1>
          <p className="text-xl text-gray-700">Test Complete - Here are your results</p>
        </div>

        {/* Main Stats */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-white/95 backdrop-blur border-2 border-indigo-200">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-indigo-600" />
                </div>
                <CardTitle>Typing Speed</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-5xl text-indigo-600 mb-2">{results.wpm}</p>
              <p className="text-gray-600">Words Per Minute (WPM)</p>
            </CardContent>
          </Card>

          <Card className="bg-white/95 backdrop-blur border-2 border-green-200">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle>Accuracy</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-5xl text-green-600 mb-2">{results.accuracy}%</p>
              <p className="text-gray-600">Overall Accuracy</p>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Stats */}
        <Card className="bg-white/95 backdrop-blur mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-600" />
              Detailed Statistics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-blue-600" />
                    <span className="text-gray-700">Time Elapsed</span>
                  </div>
                  <span className="text-lg text-blue-600">{results.timeElapsed}s</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-purple-600" />
                    <span className="text-gray-700">Total Characters</span>
                  </div>
                  <span className="text-lg text-purple-600">{results.totalChars}</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-gray-700">Correct Characters</span>
                  </div>
                  <span className="text-lg text-green-600">{results.correctChars}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <XCircle className="w-5 h-5 text-red-600" />
                    <span className="text-gray-700">Errors</span>
                  </div>
                  <span className="text-lg text-red-600">{results.errorChars}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Feedback */}
        <Card className="bg-white/95 backdrop-blur mb-8">
          <CardHeader>
            <CardTitle>Personalized Feedback</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {feedback.map((item, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-indigo-50 rounded-lg">
                  <span className="text-indigo-600 mt-1">✓</span>
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Benchmark Info */}
        <Card className="bg-white/90 backdrop-blur mb-8">
          <CardHeader>
            <CardTitle className="text-lg">Typing Speed Benchmarks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between p-2 rounded">
                <span className="text-gray-600">Beginner:</span>
                <span>0-25 WPM</span>
              </div>
              <div className="flex justify-between p-2 bg-gray-50 rounded">
                <span className="text-gray-600">Intermediate:</span>
                <span>25-40 WPM</span>
              </div>
              <div className="flex justify-between p-2 rounded">
                <span className="text-gray-600">Advanced:</span>
                <span>40-60 WPM</span>
              </div>
              <div className="flex justify-between p-2 bg-gray-50 rounded">
                <span className="text-gray-600">Professional:</span>
                <span>60+ WPM</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            onClick={onTryAgain}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-6 text-lg"
          >
            Practice Again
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
