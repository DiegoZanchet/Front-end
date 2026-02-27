import { Lesson } from '@/lib/lessons';
import { BookOpen, Lock, CheckCircle2 } from 'lucide-react';

interface LessonSelectorProps {
  lessons: Lesson[];
  selectedLessonId: string | null;
  completedLessons: Set<string>;
  onSelectLesson: (lessonId: string) => void;
}

export default function LessonSelector({
  lessons,
  selectedLessonId,
  completedLessons,
  onSelectLesson,
}: LessonSelectorProps) {
  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'text-primary';
      case 'intermediate':
        return 'text-secondary';
      case 'advanced':
        return 'text-accent';
      default:
        return 'text-muted-foreground';
    }
  };

  const getLevelLabel = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'Iniciante';
      case 'intermediate':
        return 'Intermediário';
      case 'advanced':
        return 'Avançado';
      default:
        return level;
    }
  };

  return (
    <div className="w-full space-y-3">
      <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
        <BookOpen className="w-5 h-5 text-primary" />
        Lições
      </h2>

      {lessons.map((lesson, index) => {
        const isCompleted = completedLessons.has(lesson.id);
        const isSelected = selectedLessonId === lesson.id;
        const canAccess = index === 0 || completedLessons.has(lessons[index - 1].id);

        return (
          <button
            key={lesson.id}
            onClick={() => canAccess && onSelectLesson(lesson.id)}
            disabled={!canAccess}
            className={`w-full text-left p-4 rounded-lg transition-all duration-300 bg-card border-2 ${
              isSelected
                ? 'border-primary'
                : 'border-muted'
            } ${!canAccess ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-foreground">{lesson.title}</h3>
                  {isCompleted && (
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                  )}
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  {lesson.description}
                </p>
                <div className="flex items-center gap-3 text-xs">
                  <span className={`font-semibold ${getLevelColor(lesson.level)}`}>
                    {getLevelLabel(lesson.level)}
                  </span>
                  <span className="text-muted-foreground">
                    {lesson.exercises.length} exercício{lesson.exercises.length !== 1 ? 's' : ''}
                  </span>
                </div>
              </div>

              {!canAccess && (
                <Lock className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-1" />
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
