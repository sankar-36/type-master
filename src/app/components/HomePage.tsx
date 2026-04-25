import { Keyboard, Target, Clock, Award } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

interface HomePageProps {
  onStartPractice: () => void;
}

export function HomePage({ onStartPractice }: HomePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Keyboard className="w-12 h-12 text-indigo-600" />
            <h1 className="text-4xl md:text-5xl text-indigo-900">TypeMaster</h1>
          </div>
          <p className="text-xl text-gray-700">
            Improve your typing speed and accuracy with structured practice
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="bg-white/80 backdrop-blur">
            <CardHeader>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <CardTitle className="text-lg">Real-time Timer</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Timer starts automatically when you begin typing and tracks your progress
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-2">
                <Target className="w-6 h-6 text-green-600" />
              </div>
              <CardTitle className="text-lg">Accuracy Tracking</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Monitor your typing accuracy and identify areas for improvement
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur">
            <CardHeader>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-2">
                <Award className="w-6 h-6 text-purple-600" />
              </div>
              <CardTitle className="text-lg">WPM Calculation</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Track your Words Per Minute (WPM) to measure typing speed
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur">
            <CardHeader>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-2">
                <Keyboard className="w-6 h-6 text-orange-600" />
              </div>
              <CardTitle className="text-lg">Practice Exercises</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Randomly generated text passages to keep your practice fresh and engaging
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Instructions */}
        <Card className="bg-white/90 backdrop-blur mb-8">
          <CardHeader>
            <CardTitle className="text-2xl">How to Use TypeMaster</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center">
                1
              </div>
              <div>
                <h3 className="text-lg mb-1">Click "Start Practice"</h3>
                <p className="text-gray-600">
                  Begin your typing session by clicking the start button below
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center">
                2
              </div>
              <div>
                <h3 className="text-lg mb-1">Start Typing</h3>
                <p className="text-gray-600">
                  Begin typing the displayed text. The timer will start automatically when you type the first character
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center">
                3
              </div>
              <div>
                <h3 className="text-lg mb-1">Watch Your Progress</h3>
                <p className="text-gray-600">
                  See real-time feedback with correct characters in green and errors in red
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center">
                4
              </div>
              <div>
                <h3 className="text-lg mb-1">Review Your Results</h3>
                <p className="text-gray-600">
                  After completing the test, view your WPM, accuracy, and detailed statistics
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tips */}
        <Card className="bg-white/90 backdrop-blur mb-8">
          <CardHeader>
            <CardTitle className="text-xl">Tips for Better Typing</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-indigo-600">•</span>
                <span>Keep your fingers on the home row (ASDF for left hand, JKL; for right hand)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-600">•</span>
                <span>Focus on accuracy first, speed will come naturally with practice</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-600">•</span>
                <span>Maintain a comfortable posture and keep your wrists elevated</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-600">•</span>
                <span>Practice regularly for at least 15-20 minutes per day</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-600">•</span>
                <span>Don't look at the keyboard - train yourself to type by feel</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Start Button */}
        <div className="text-center">
          <Button 
            onClick={onStartPractice}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-6 text-lg"
          >
            Start Practice
          </Button>
        </div>
      </div>
    </div>
  );
}
