import { useState, useEffect } from 'react';
import { lessons, Lesson, Exercise } from '@/lib/lessons';
import LessonSelector from '@/components/LessonSelector';
import LessonInfo from '@/components/LessonInfo';
import TypingExercise, { ExerciseStats } from '@/components/TypingExercise';
import { Button } from '@/components/ui/button';
import { Zap, Home as HomeIcon, BarChart3 } from 'lucide-react';

type ViewMode = 'home' | 'lesson' | 'exercise' | 'progress';

export default function Home() {
  const [viewMode, setViewMode] = useState<ViewMode>('home');
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [selectedExerciseIndex, setSelectedExerciseIndex] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());
  const [completedExercises, setCompletedExercises] = useState<Set<string>>(new Set());
  const [stats, setStats] = useState<Map<string, ExerciseStats>>(new Map());

  // Load progress from localStorage
  useEffect(() => {
        const saved = localStorage.getItem('typing-progress');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setCompletedLessons(new Set(data.completedLessons || []));
        setCompletedExercises(new Set(data.completedExercises || []));
        const statsMap = new Map<string, ExerciseStats>(data.stats || []);
        setStats(statsMap);
      } catch (e) {
        console.error('Failed to load progress:', e);
      }
    }
  }, []);

  // Save progress to localStorage
  useEffect(() => {
    const data = {
      completedLessons: Array.from(completedLessons),
      completedExercises: Array.from(completedExercises),
      stats: Array.from(stats.entries()),
    };
    localStorage.setItem('typing-progress', JSON.stringify(data));
  }, [completedLessons, completedExercises, stats]);

  const selectedLesson = selectedLessonId
    ? lessons.find((l) => l.id === selectedLessonId)
    : null;
  const currentExercise = selectedLesson?.exercises[selectedExerciseIndex];

  const handleSelectLesson = (lessonId: string) => {
    setSelectedLessonId(lessonId);
    setSelectedExerciseIndex(0);
    setViewMode('lesson');
  };

  const handleExerciseComplete = (exerciseStats: ExerciseStats) => {
    if (currentExercise) {
      setCompletedExercises((prev) => new Set(prev).add(currentExercise.id));
      setStats((prev) => new Map(prev).set(currentExercise.id, exerciseStats));

      // Check if all exercises in lesson are completed
      if (selectedLesson) {
        const allExercisesCompleted = selectedLesson.exercises.every((ex) =>
          completedExercises.has(ex.id) || ex.id === currentExercise.id
        );

        if (allExercisesCompleted) {
          setCompletedLessons((prev) => new Set(prev).add(selectedLesson.id));
        }
      }
    }
  };

  const handleNextExercise = () => {
    if (selectedLesson && selectedExerciseIndex < selectedLesson.exercises.length - 1) {
      setSelectedExerciseIndex((prev) => prev + 1);
    } else {
      setViewMode('lesson');
    }
  };

  const handleStartExercise = () => {
    setViewMode('exercise');
  };

  const calculateOverallStats = () => {
    let totalExercises = 0;
    let totalAccuracy = 0;
    let totalWPM = 0;

    stats.forEach((stat) => {
      totalExercises++;
      totalAccuracy += stat.accuracy;
      totalWPM += stat.wpm;
    });

    return {
      exercisesCompleted: totalExercises,
      averageAccuracy: totalExercises > 0 ? Math.round(totalAccuracy / totalExercises) : 0,
      averageWPM: totalExercises > 0 ? Math.round(totalWPM / totalExercises) : 0,
    };
  };

  const overallStats = calculateOverallStats();
  const progressPercentage = Math.round((completedLessons.size / lessons.length) * 100);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b-2 border-primary/30 sticky top-0 z-50">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Zap className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold text-primary" style={{textShadow: '0 0 10px #00ff88, 0 0 20px #00ff88'}}>Typing Master</h1>
          </div>

          <nav className="flex items-center gap-2">
            <Button
              variant={viewMode === 'home' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('home')}
              className="gap-2"
            >
              <HomeIcon className="w-4 h-4" />
              Início
            </Button>
            <Button
              variant={viewMode === 'progress' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('progress')}
              className="gap-2"
            >
              <BarChart3 className="w-4 h-4" />
              Progresso
            </Button>
          </nav>
        </div>
      </header>

      {/* Main content */}
      <main className="container py-8">
        {viewMode === 'home' && (
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Hero section */}
            <div className="bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 rounded-lg p-8 border-2 border-primary text-center">
              <h2 className="text-4xl font-bold text-primary mb-4">
                Bem-vindo ao Typing Master
              </h2>
              <p className="text-foreground/80 text-lg mb-6 max-w-2xl mx-auto">
                Aprenda a digitar rápido e com precisão através de lições estruturadas e exercícios
                progressivos. Comece do zero e se torne um mestre da digitação!
              </p>
              <Button
                onClick={() => setViewMode('lesson')}
                className="text-lg px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg transition-all duration-300 hover:scale-105"
              >
                Começar Agora
              </Button>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-card rounded-lg p-4 border-2 border-primary">
                <div className="stat-label">Lições Completadas</div>
                <div className="stat-value">{completedLessons.size}</div>
                <div className="text-xs text-muted-foreground mt-2">
                  de {lessons.length} lições
                </div>
              </div>
              <div className="bg-card rounded-lg p-4 border-2 border-primary">
                <div className="stat-label">Exercícios Feitos</div>
                <div className="stat-value">{completedExercises.size}</div>
                <div className="text-xs text-muted-foreground mt-2">
                  {overallStats.averageAccuracy}% de precisão média
                </div>
              </div>
              <div className="bg-card rounded-lg p-4 border-2 border-primary">
                <div className="stat-label">Velocidade Média</div>
                <div className="stat-value">{overallStats.averageWPM}</div>
                <div className="text-xs text-muted-foreground mt-2">
                  palavras por minuto
                </div>
              </div>
            </div>

            {/* Lessons grid */}
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">Escolha uma Lição</h3>
              <div className="space-y-3">
                {lessons.map((lesson, index) => {
                  const canAccess = index === 0 || completedLessons.has(lessons[index - 1].id);
                  return (
                    <button
                      key={lesson.id}
                      onClick={() => canAccess && handleSelectLesson(lesson.id)}
                      disabled={!canAccess}
                      className={`w-full text-left p-4 rounded-lg transition-all duration-300 bg-card border-2 ${
                        !canAccess ? 'opacity-50 cursor-not-allowed border-muted' : 'border-muted'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-semibold text-foreground">{lesson.title}</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                            {lesson.exercises.length} exercício{lesson.exercises.length !== 1 ? 's' : ''}
                          </p>
                        </div>
                        {completedLessons.has(lesson.id) && (
                          <div className="text-primary font-bold">✓</div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {viewMode === 'lesson' && selectedLesson && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <LessonSelector
                lessons={lessons}
                selectedLessonId={selectedLessonId}
                completedLessons={completedLessons}
                onSelectLesson={handleSelectLesson}
              />
            </div>

            {/* Main content */}
            <div className="lg:col-span-2 space-y-6">
              <LessonInfo lesson={selectedLesson} />

              {/* Exercise navigation */}
              <div className="bg-card rounded-lg p-4 border-2 border-primary">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-foreground">
                    Exercício {selectedExerciseIndex + 1} de {selectedLesson.exercises.length}
                  </h3>
                  <div className="text-xs text-muted-foreground">
                    {Math.round(
                      ((selectedExerciseIndex + 1) / selectedLesson.exercises.length) * 100
                    )}%
                  </div>
                </div>
                <div className="h-1 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary via-secondary to-accent"
                    style={{
                      width: `${((selectedExerciseIndex + 1) / selectedLesson.exercises.length) * 100}%`,
                      transition: 'width 0.3s ease-out'
                    }}
                  />
                </div>
              </div>

              {/* Exercise list */}
              <div className="space-y-2">
                {selectedLesson.exercises.map((exercise, index) => (
                  <button
                    key={exercise.id}
                    onClick={() => setSelectedExerciseIndex(index)}
                    className={`w-full text-left p-3 rounded-lg transition-all duration-300 bg-card border-2 ${
                      index === selectedExerciseIndex
                        ? 'border-primary'
                        : 'border-muted hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-foreground">
                        Exercício {index + 1}
                      </span>
                      {completedExercises.has(exercise.id) && (
                        <span className="text-xs text-primary font-bold">✓</span>
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {/* Start button */}
              <Button
                onClick={handleStartExercise}
                className="w-full text-lg py-3 bg-primary text-primary-foreground font-semibold rounded-lg transition-all duration-300 hover:scale-105"
              >
                Começar Exercício
              </Button>
            </div>
          </div>
        )}

        {viewMode === 'exercise' && currentExercise && (
          <div className="max-w-2xl mx-auto">
            <TypingExercise
              exercise={currentExercise}
              onComplete={(stats) => {
                handleExerciseComplete(stats);
                setTimeout(() => {
                  if (
                    selectedLesson &&
                    selectedExerciseIndex < selectedLesson.exercises.length - 1
                  ) {
                    handleNextExercise();
                  } else {
                    setViewMode('lesson');
                  }
                }, 2000);
              }}
            />
          </div>
        )}

        {viewMode === 'progress' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold text-primary mb-6">Seu Progresso</h2>

            {/* Overall stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-card rounded-lg p-4 border-2 border-primary">
                <div className="stat-label">Progresso Total</div>
                <div className="stat-value">{progressPercentage}%</div>
              </div>
              <div className="bg-card rounded-lg p-4 border-2 border-primary">
                <div className="stat-label">Lições Completadas</div>
                <div className="stat-value">{completedLessons.size}</div>
              </div>
              <div className="bg-card rounded-lg p-4 border-2 border-primary">
                <div className="stat-label">Exercícios Feitos</div>
                <div className="stat-value">{completedExercises.size}</div>
              </div>
              <div className="bg-card rounded-lg p-4 border-2 border-primary">
                <div className="stat-label">Precisão Média</div>
                <div className="stat-value">{overallStats.averageAccuracy}%</div>
              </div>
            </div>

            {/* Progress by lesson */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-foreground">Progresso por Lição</h3>
              {lessons.map((lesson) => {
                const lessonExercises = lesson.exercises;
                const completedCount = lessonExercises.filter((ex) =>
                  completedExercises.has(ex.id)
                ).length;
                const percentage = Math.round((completedCount / lessonExercises.length) * 100);

                return (
                  <div key={lesson.id} className="bg-card rounded-lg p-4 border-2 border-primary">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-foreground">{lesson.title}</h4>
                      <span className="text-sm text-muted-foreground">
                        {completedCount}/{lessonExercises.length}
                      </span>
                    </div>
                    <div className="h-1 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary via-secondary to-accent"
                        style={{ width: `${percentage}%`, transition: 'width 0.3s ease-out' }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Best performances */}
            {stats.size > 0 && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-foreground">Melhores Desempenhos</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Array.from(stats.entries())
                        .sort((a, b) => b[1].wpm - a[1].wpm)
                        .slice(0, 4)
                        .map(([exerciseId, stat]) => (
                          <div key={exerciseId} className="bg-card rounded-lg p-4 border-2 border-primary">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <div className="stat-label">Velocidade</div>
                            <div className="stat-value">{stat.wpm} WPM</div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs text-muted-foreground">Precisão</div>
                            <div className="text-lg font-bold text-primary">{stat.accuracy}%</div>
                          </div>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {stat.timeSeconds}s • {stat.errors} erro{stat.errors !== 1 ? 's' : ''}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            <Button
              onClick={() => setViewMode('home')}
              className="w-full text-lg py-3 bg-primary text-primary-foreground font-semibold rounded-lg transition-all duration-300 hover:scale-105"
            >
              Voltar ao Início
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
