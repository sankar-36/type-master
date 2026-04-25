import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { ArrowLeft, Type, Circle } from 'lucide-react';

interface MixedKeyOptionsProps {
  onSelectOption: (option: 'lowercase' | 'uppercase' | 'mixed') => void;
  onBack: () => void;
}

export function MixedKeyOptions({ onSelectOption, onBack }: MixedKeyOptionsProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl text-indigo-900">Mixed Key Combinations</h1>
          <Button 
            variant="outline" 
            onClick={onBack}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Intermediate
          </Button>
        </div>

        {/* Description */}
        <Card className="mb-8 bg-white/90 backdrop-blur">
          <CardContent className="pt-6">
            <p className="text-center text-gray-700 text-lg">
              Select the type of letter practice you want to focus on. Each option will generate 
              random letters to help you improve your typing accuracy and speed.
            </p>
          </CardContent>
        </Card>

        {/* Options Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Only Small Letters */}
          <Card className="bg-white/95 backdrop-blur hover:shadow-xl transition-all hover:scale-105 cursor-pointer border-2 border-green-200 hover:border-green-400">
            <CardHeader>
              <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <div className="text-3xl font-mono text-green-600">abc</div>
              </div>
              <CardTitle className="text-center text-2xl text-green-700">
                Small Letters Only
              </CardTitle>
              <CardDescription className="text-center">
                Practice lowercase letters (a-z)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li className="flex items-start gap-2">
                  <Circle className="w-3 h-3 mt-1 fill-green-500 text-green-500" />
                  <span>Focus on lowercase alphabet</span>
                </li>
                <li className="flex items-start gap-2">
                  <Circle className="w-3 h-3 mt-1 fill-green-500 text-green-500" />
                  <span>Build foundational typing skills</span>
                </li>
                <li className="flex items-start gap-2">
                  <Circle className="w-3 h-3 mt-1 fill-green-500 text-green-500" />
                  <span>500 random lowercase characters</span>
                </li>
                <li className="flex items-start gap-2">
                  <Circle className="w-3 h-3 mt-1 fill-green-500 text-green-500" />
                  <span>Beginner-friendly practice</span>
                </li>
              </ul>
              <div className="bg-green-50 rounded-lg p-4 mb-4">
                <p className="text-xs text-green-700 font-mono text-center">
                  Example: abxyz qwert fghij klmno...
                </p>
              </div>
              <Button 
                onClick={() => onSelectOption('lowercase')}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-6 text-lg"
              >
                Start Practice
              </Button>
            </CardContent>
          </Card>

          {/* Only Capital Letters */}
          <Card className="bg-white/95 backdrop-blur hover:shadow-xl transition-all hover:scale-105 cursor-pointer border-2 border-blue-200 hover:border-blue-400">
            <CardHeader>
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <div className="text-3xl font-mono text-blue-600">ABC</div>
              </div>
              <CardTitle className="text-center text-2xl text-blue-700">
                Capital Letters Only
              </CardTitle>
              <CardDescription className="text-center">
                Practice uppercase letters (A-Z)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li className="flex items-start gap-2">
                  <Circle className="w-3 h-3 mt-1 fill-blue-500 text-blue-500" />
                  <span>Focus on uppercase alphabet</span>
                </li>
                <li className="flex items-start gap-2">
                  <Circle className="w-3 h-3 mt-1 fill-blue-500 text-blue-500" />
                  <span>Master Shift key usage</span>
                </li>
                <li className="flex items-start gap-2">
                  <Circle className="w-3 h-3 mt-1 fill-blue-500 text-blue-500" />
                  <span>500 random uppercase characters</span>
                </li>
                <li className="flex items-start gap-2">
                  <Circle className="w-3 h-3 mt-1 fill-blue-500 text-blue-500" />
                  <span>Intermediate-level challenge</span>
                </li>
              </ul>
              <div className="bg-blue-50 rounded-lg p-4 mb-4">
                <p className="text-xs text-blue-700 font-mono text-center">
                  Example: ABXYZ QWERT FGHIJ KLMNO...
                </p>
              </div>
              <Button 
                onClick={() => onSelectOption('uppercase')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg"
              >
                Start Practice
              </Button>
            </CardContent>
          </Card>

          {/* Mixed Small and Capital Letters */}
          <Card className="bg-white/95 backdrop-blur hover:shadow-xl transition-all hover:scale-105 cursor-pointer border-2 border-purple-200 hover:border-purple-400">
            <CardHeader>
              <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <div className="text-3xl font-mono text-purple-600">AaBb</div>
              </div>
              <CardTitle className="text-center text-2xl text-purple-700">
                Mixed Letters
              </CardTitle>
              <CardDescription className="text-center">
                Practice both lowercase & uppercase (a-z, A-Z)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li className="flex items-start gap-2">
                  <Circle className="w-3 h-3 mt-1 fill-purple-500 text-purple-500" />
                  <span>Combined upper & lowercase</span>
                </li>
                <li className="flex items-start gap-2">
                  <Circle className="w-3 h-3 mt-1 fill-purple-500 text-purple-500" />
                  <span>Advanced Shift key mastery</span>
                </li>
                <li className="flex items-start gap-2">
                  <Circle className="w-3 h-3 mt-1 fill-purple-500 text-purple-500" />
                  <span>500 random mixed characters</span>
                </li>
                <li className="flex items-start gap-2">
                  <Circle className="w-3 h-3 mt-1 fill-purple-500 text-purple-500" />
                  <span>Maximum challenge level</span>
                </li>
              </ul>
              <div className="bg-purple-50 rounded-lg p-4 mb-4">
                <p className="text-xs text-purple-700 font-mono text-center">
                  Example: AbXyZ QwErT FgHiJ KlMnO...
                </p>
              </div>
              <Button 
                onClick={() => onSelectOption('mixed')}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white py-6 text-lg"
              >
                Start Practice
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Tips Section */}
        <Card className="mt-8 bg-gradient-to-br from-amber-50 to-yellow-50 border-amber-200">
          <CardContent className="pt-6">
            <div className="space-y-3">
              <p className="text-center mb-4">
                <strong className="text-amber-700 text-lg">💡 Practice Tips</strong>
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white/60 p-4 rounded-lg">
                  <p className="font-semibold text-green-700 mb-2">🟢 Small Letters</p>
                  <p className="text-sm text-gray-600">
                    Perfect for building muscle memory and finger positioning without Shift key complexity.
                  </p>
                </div>
                <div className="bg-white/60 p-4 rounded-lg">
                  <p className="font-semibold text-blue-700 mb-2">🔵 Capital Letters</p>
                  <p className="text-sm text-gray-600">
                    Focus on proper Shift key technique. Use left Shift for right-hand keys and vice versa.
                  </p>
                </div>
                <div className="bg-white/60 p-4 rounded-lg">
                  <p className="font-semibold text-purple-700 mb-2">🟣 Mixed Letters</p>
                  <p className="text-sm text-gray-600">
                    Challenge yourself with random case changes. Improves adaptability and typing reflexes.
                  </p>
                </div>
              </div>
              <div className="mt-4 p-3 bg-white/60 rounded-lg text-center">
                <p className="text-sm text-gray-600">
                  <strong>Recommended Path:</strong> Start with Small Letters → Capital Letters → Mixed Letters
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
