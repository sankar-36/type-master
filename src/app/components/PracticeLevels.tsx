import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Home, BookOpen, GraduationCap, Trophy } from 'lucide-react';

interface PracticeLevelsProps {
  onSelectLevel: (level: 'basic' | 'intermediate' | 'advanced') => void;
  onBackToHome: () => void;
}

export function PracticeLevels({ onSelectLevel, onBackToHome }: PracticeLevelsProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl text-indigo-900">Select Practice Level</h1>
          <Button 
            variant="outline" 
            onClick={onBackToHome}
            className="gap-2"
          >
            <Home className="w-4 h-4" />
            Home
          </Button>
        </div>

        {/* Practice Level Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Basic Practice */}
          <Card className="bg-white/95 backdrop-blur hover:shadow-xl transition-shadow cursor-pointer border-2 border-green-200">
            <CardHeader>
              <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <BookOpen className="w-8 h-8 text-green-600" />
              </div>
              <CardTitle className="text-center text-2xl text-green-700">
                Basic Practice
              </CardTitle>
              <CardDescription className="text-center">
                Perfect for beginners learning the home row keys
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li>• Home row key exercises</li>
                <li>• Simple letter combinations</li>
                <li>• Build muscle memory</li>
                <li>• 7 progressive exercises</li>
              </ul>
              <Button 
                onClick={() => onSelectLevel('basic')}
                className="w-full bg-green-600 hover:bg-green-700 text-white"
              >
                Start Basic Practice
              </Button>
            </CardContent>
          </Card>

          {/* Intermediate Practice */}
          <Card className="bg-white/95 backdrop-blur hover:shadow-xl transition-shadow cursor-pointer border-2 border-blue-200">
            <CardHeader>
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <GraduationCap className="w-8 h-8 text-blue-600" />
              </div>
              <CardTitle className="text-center text-2xl text-blue-700">
                Intermediate Practice
              </CardTitle>
              <CardDescription className="text-center">
                Expand your skills with more complex patterns
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li>• Mixed key combinations</li>
                <li>• Paragraph typing practice</li>
                <li>• WPM speed tests</li>
                <li>• 3 practice modes</li>
              </ul>
              <Button 
                onClick={() => onSelectLevel('intermediate')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              >
                Start Intermediate Practice
              </Button>
            </CardContent>
          </Card>

          {/* Advanced Practice */}
          <Card className="bg-white/95 backdrop-blur hover:shadow-xl transition-shadow cursor-pointer border-2 border-purple-200">
            <CardHeader>
              <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Trophy className="w-8 h-8 text-purple-600" />
              </div>
              <CardTitle className="text-center text-2xl text-purple-700">
                Advanced Practice
              </CardTitle>
              <CardDescription className="text-center">
                Master typing with challenging exercises
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600 mb-6">
                <li>• Full keyboard mastery</li>
                <li>• Numbers and symbols</li>
                <li>• Professional speed</li>
                <li>• Coming soon</li>
              </ul>
              <Button 
                onClick={() => onSelectLevel('advanced')}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                disabled
              >
                Coming Soon
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}