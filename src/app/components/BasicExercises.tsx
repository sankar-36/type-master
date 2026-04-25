import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { ArrowLeft } from 'lucide-react';

interface BasicExercisesProps {
  onSelectExercise: (exerciseId: number) => void;
  onBack: () => void;
}

const exercises = [
  { id: 1, text: 'asdfgf ;lkjhj asdfgf ;lkjhj asdfgf ;lkjhj asdfgf ;lkjhj asdfgf ;lkjhj asdfgf ;lkjhj', description: 'Lesson I' },
  { id: 2, text: 'awerqfa ;oiupj;', description: 'Lesson II' },
  { id: 3, text: 'gftfr hjyuj gftfr hjyuj gftfr hjyuj gftfr hjyuj gftfr hjyuj gftfr hjyuj', description: 'Lesson III' },
  { id: 4, text: 'azxcvfa lkmnbj azxcvfa lkmnbj azxcvfa lkmnbj azxcvfa lkmnbj azxcvfa lkmnbj', description: 'Lesson IV' },
  { id: 5, text: 'abcdefghijklmnopqrstuvwxyz Zyxwvutsrqponmlkjihgfedcba', description: 'Lesson V' },
  { id: 6, text: '123454 098767 123454 098767 123454 098767 123454 098767 123454', description: 'Lesson VI' },
  { id: 7, text: 'Using the Shift Keys Using the Shift Keys Using the Shift Keys Using th', description: 'Lesson VII' },
  { id: 8, text: 'custom', description: 'Custom Text Practice' },
];

export function BasicExercises({ onSelectExercise, onBack }: BasicExercisesProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl text-indigo-900">Basic Practice Exercises</h1>
          <Button 
            variant="outline" 
            onClick={onBack}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
        </div>

        {/* Exercise Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {exercises.map((exercise) => (
            <Card
              key={exercise.id}
              className={`bg-white/95 backdrop-blur hover:shadow-xl transition-all hover:scale-105 cursor-pointer ${
                exercise.id === 8 ? 'border-2 border-green-400' : 'border-2 border-blue-200'
              }`}
              onClick={() => onSelectExercise(exercise.id)}
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <div className={`w-12 h-12 ${
                    exercise.id === 8 ? 'bg-green-600' : 'bg-blue-600'
                  } text-white rounded-lg flex items-center justify-center text-xl`}>
                    {exercise.id}
                  </div>
                  {exercise.id === 8 ? (
                    <div className="text-lg font-semibold bg-green-100 px-4 py-2 rounded border border-green-300 text-green-800">
                      Your Own Text
                    </div>
                  ) : (
                    <div className="text-2xl font-mono bg-orange-100 px-4 py-2 rounded border border-orange-300">
                      {exercise.text}
                    </div>
                  )}
                </div>
                <CardTitle className="text-lg text-gray-700">
                  {exercise.description}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Button
                  className={`w-full ${
                    exercise.id === 8
                      ? 'bg-green-600 hover:bg-green-700'
                      : 'bg-blue-600 hover:bg-blue-700'
                  } text-white`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectExercise(exercise.id);
                  }}
                >
                  {exercise.id === 8 ? 'Enter Custom Text' : `Start Exercise ${exercise.id}`}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Info Card */}
        <Card className="bg-white/90 backdrop-blur mt-8">
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600 text-center">
              💡 Each exercise requires you to type <strong>650 correct characters</strong>. 
              Focus on accuracy first, speed will improve with practice!
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}