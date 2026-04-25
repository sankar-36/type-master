import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { ArrowLeft, Keyboard, FileText, Clock, Type } from 'lucide-react';

interface IntermediateOptionsProps {
  onSelectOption: (option: 'mixed-keys' | 'paragraph' | 'wpm' | 'custom-text-intermediate') => void;
  onBack: () => void;
}

export function IntermediateOptions({ onSelectOption, onBack }: IntermediateOptionsProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl text-indigo-900">Intermediate Practice</h1>
          <Button 
            variant="outline" 
            onClick={onBack}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Levels
          </Button>
        </div>

        {/* Practice Options Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Mixed Key Combinations */}
          <Card className="bg-white/95 backdrop-blur hover:shadow-xl transition-shadow cursor-pointer border-2 border-blue-200 hover:border-blue-400">
            <CardHeader>
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Keyboard className="w-8 h-8 text-blue-600" />
              </div>
              <CardTitle className="text-center text-2xl text-blue-700">
                Mixed Key Combinations
              </CardTitle>
              <CardDescription className="text-center">
                Practice typing random mixed key letters
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li>• Random letter combinations</li>
                <li>• Build typing flexibility</li>
                <li>• Timed practice sessions</li>
                <li>• Real-time accuracy tracking</li>
              </ul>
              <Button 
                onClick={() => onSelectOption('mixed-keys')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              >
                Start Practice
              </Button>
            </CardContent>
          </Card>

          {/* Paragraph Practice */}
          <Card className="bg-white/95 backdrop-blur hover:shadow-xl transition-shadow cursor-pointer border-2 border-green-200 hover:border-green-400">
            <CardHeader>
              <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <FileText className="w-8 h-8 text-green-600" />
              </div>
              <CardTitle className="text-center text-2xl text-green-700">
                Paragraph Practice
              </CardTitle>
              <CardDescription className="text-center">
                Type paragraphs with custom word counts
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li>• Choose word count (50-500)</li>
                <li>• Real sentence structures</li>
                <li>• Natural typing flow</li>
                <li>• Comprehensive statistics</li>
              </ul>
              <Button 
                onClick={() => onSelectOption('paragraph')}
                className="w-full bg-green-600 hover:bg-green-700 text-white"
              >
                Start Practice
              </Button>
            </CardContent>
          </Card>

          {/* Words Per Minute Test */}
          <Card className="bg-white/95 backdrop-blur hover:shadow-xl transition-shadow cursor-pointer border-2 border-purple-200 hover:border-purple-400">
            <CardHeader>
              <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Clock className="w-8 h-8 text-purple-600" />
              </div>
              <CardTitle className="text-center text-2xl text-purple-700">
                Words Per Minute
              </CardTitle>
              <CardDescription className="text-center">
                Timed typing test with WPM calculation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li>• 100-word typing test</li>
                <li>• Customizable time limit</li>
                <li>• WPM calculation</li>
                <li>• Detailed performance report</li>
              </ul>
              <Button
                onClick={() => onSelectOption('wpm')}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white"
              >
                Start Test
              </Button>
            </CardContent>
          </Card>

          {/* Custom Text Practice */}
          <Card className="bg-white/95 backdrop-blur hover:shadow-xl transition-shadow cursor-pointer border-2 border-orange-200 hover:border-orange-400">
            <CardHeader>
              <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Type className="w-8 h-8 text-orange-600" />
              </div>
              <CardTitle className="text-center text-2xl text-orange-700">
                Custom Text
              </CardTitle>
              <CardDescription className="text-center">
                Practice with your own custom content
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li>• Input your own text</li>
                <li>• Practice any content you want</li>
                <li>• Real-time performance tracking</li>
                <li>• Detailed statistics</li>
              </ul>
              <Button
                onClick={() => onSelectOption('custom-text-intermediate')}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white"
              >
                Start Practice
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Info Section */}
        <Card className="mt-8 bg-white/90 backdrop-blur">
          <CardContent className="pt-6">
            <div className="space-y-2 text-sm text-gray-600">
              <p className="text-lg mb-4">📚 <strong>About Intermediate Practice</strong></p>
              <p className="mb-4">
                The Intermediate level helps you expand your typing skills beyond basic exercises. 
                Each practice mode is designed to challenge different aspects of your typing ability.
              </p>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <strong className="text-blue-700">Mixed Keys:</strong>
                  <p className="mt-2 text-xs">Focus on finger dexterity with random character patterns</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <strong className="text-green-700">Paragraphs:</strong>
                  <p className="mt-2 text-xs">Practice with real text to build natural typing rhythm</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <strong className="text-purple-700">WPM Test:</strong>
                  <p className="mt-2 text-xs">Measure your typing speed under timed conditions</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <strong className="text-orange-700">Custom Text:</strong>
                  <p className="mt-2 text-xs">Practice typing your own custom content and material</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
