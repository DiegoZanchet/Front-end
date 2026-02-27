import { Lesson } from '@/lib/lessons';
import { Lightbulb } from 'lucide-react';

interface LessonInfoProps {
  lesson: Lesson;
}

export default function LessonInfo({ lesson }: LessonInfoProps) {
  return (
    <div className="w-full space-y-4">
      {/* Lesson header */}
      <div className="bg-card rounded-lg p-6 border-2 border-primary">
        <h1 className="text-2xl font-bold text-primary mb-2">{lesson.title}</h1>
        <p className="text-foreground/80">{lesson.description}</p>
      </div>

      {/* Tips section */}
      <div className="bg-card rounded-lg p-6 border-2 border-secondary">
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb className="w-5 h-5 text-secondary" />
          <h2 className="text-lg font-semibold text-foreground">Dicas Importantes</h2>
        </div>

        <ul className="space-y-3">
          {lesson.tips.map((tip, index) => (
            <li key={index} className="flex gap-3 text-foreground/80">
              <span className="text-primary font-bold flex-shrink-0 mt-0.5">
                {index + 1}.
              </span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Progress info */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-card rounded-lg p-4 border-2 border-primary">
          <div className="stat-label">Exercícios</div>
          <div className="stat-value">{lesson.exercises.length}</div>
        </div>
        <div className="bg-card rounded-lg p-4 border-2 border-primary">
          <div className="stat-label">Nível</div>
          <div className="stat-value text-secondary capitalize">
            {lesson.level === 'beginner'
              ? 'Iniciante'
              : lesson.level === 'intermediate'
                ? 'Intermediário'
                : 'Avançado'}
          </div>
        </div>
      </div>
    </div>
  );
}
