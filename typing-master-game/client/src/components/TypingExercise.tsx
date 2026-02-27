import { useState, useEffect, useRef } from 'react';
import { Exercise } from '@/lib/lessons';
import { Button } from '@/components/ui/button';
import { RotateCcw, CheckCircle2, AlertCircle } from 'lucide-react';

interface TypingExerciseProps {
  exercise: Exercise;
  onComplete: (stats: ExerciseStats) => void;
}

export interface ExerciseStats {
  accuracy: number;
  wpm: number;
  errors: number;
  timeSeconds: number;
  completed: boolean;
}

export default function TypingExercise({ exercise, onComplete }: TypingExerciseProps) {
  const [input, setInput] = useState('');
  const [isActive, setIsActive] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const targetText = exercise.text;
  const isComplete = input.length === targetText.length && input === targetText;

  // Calculate statistics
  const calculateStats = () => {
    if (!startTime) return null;

    const timeSeconds = (Date.now() - startTime) / 1000;
    const words = targetText.split(' ').length;
    const wpm = Math.round((words / timeSeconds) * 60);

    let errors = 0;
    for (let i = 0; i < Math.max(input.length, targetText.length); i++) {
      if (input[i] !== targetText[i]) {
        errors++;
      }
    }

    const accuracy = Math.round(((targetText.length - errors) / targetText.length) * 100);

    return {
      accuracy: Math.max(0, accuracy),
      wpm: Math.max(0, wpm),
      errors,
      timeSeconds: Math.round(timeSeconds),
      completed: isComplete,
    };
  };

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setInput(value);

    if (!isActive && value.length > 0) {
      setIsActive(true);
      setStartTime(Date.now());
    }

    if (value === targetText) {
      setIsActive(false);
      setShowFeedback(true);
      const stats = calculateStats();
      if (stats) {
        onComplete(stats);
      }
    }
  };

  // Reset exercise
  const handleReset = () => {
    setInput('');
    setIsActive(false);
    setStartTime(null);
    setShowFeedback(false);
    inputRef.current?.focus();
  };

  // Render character with color coding
  const renderCharacters = () => {
    return targetText.split('').map((char, index) => {
      let className = 'text-muted-foreground';

      if (index < input.length) {
        if (input[index] === char) {
          className = 'text-primary';
        } else {
          className = 'text-destructive bg-destructive/20';
        }
      }

      return (
        <span key={index} className={className}>
          {char}
        </span>
      );
    });
  };

  const stats = calculateStats();

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      {/* Instructions */}
      <div className="bg-card rounded-lg p-4 border-2 border-secondary">
        <p className="text-sm text-muted-foreground mb-2">Instruções:</p>
        <p className="text-foreground">{exercise.instructions}</p>
      </div>

      {/* Target text display */}
      <div className="bg-card rounded-lg p-6 font-mono text-lg leading-relaxed border-2 border-primary" style={{minHeight: '200px'}}>
                <div className="font-mono text-base leading-relaxed text-foreground/80">
                  {renderCharacters()}
                </div>
      </div>

      {/* Progress bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Progresso</span>
          <span>
            {input.length} / {targetText.length}
          </span>
        </div>
        <div className="h-1 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary via-secondary to-accent"
            style={{ width: `${(input.length / targetText.length) * 100}%`, transition: 'width 0.3s ease-out' }}
          />
        </div>
      </div>

      {/* Hidden input */}
      <textarea
        ref={inputRef}
        value={input}
        onChange={handleInputChange}
        className="typing-input absolute -left-full"
        placeholder="Comece a digitar aqui..."
        autoFocus
        spellCheck="false"
      />

      {/* Real input area for visual feedback */}
      <div
        className="bg-card rounded-lg p-6 font-mono text-lg leading-relaxed border-2 border-primary cursor-text"
        onClick={() => inputRef.current?.focus()}
        style={{minHeight: '200px'}}
      >
        <div className="text-muted-foreground">
          {input.length === 0 ? 'Clique aqui e comece a digitar...' : ''}
        </div>
        <div className="mt-2 font-mono text-sm">
          <span className="text-primary">{input}</span>
          {isActive && input.length < targetText.length && (
            <span className="inline-block animate-pulse text-secondary ml-1">|</span>
          )}
        </div>
      </div>

      {/* Statistics */}
      {stats && (
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-card rounded-lg p-4 border-2 border-primary">
            <div className="stat-label">Precisão</div>
            <div className="stat-value">{stats.accuracy}%</div>
          </div>
          <div className="bg-card rounded-lg p-4 border-2 border-primary">
            <div className="stat-label">Erros</div>
            <div className="stat-value text-accent">{stats.errors}</div>
          </div>
          <div className="bg-card rounded-lg p-4 border-2 border-primary">
            <div className="stat-label">Tempo</div>
            <div className="stat-value">{stats.timeSeconds}s</div>
          </div>
        </div>
      )}

      {/* Feedback */}
      {showFeedback && stats && (
        <div
          className={`rounded-lg p-4 flex items-start gap-3 ${
            stats.accuracy >= 95
              ? 'bg-primary/20 border-2 border-primary'
              : 'bg-accent/20 border-2 border-accent'
          }`}
        >
          {stats.accuracy >= 95 ? (
            <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
          )}
          <div>
            <p className="font-semibold text-foreground">
              {stats.accuracy >= 95
                ? '✓ Excelente! Você completou o exercício!'
                : 'Tente novamente para melhorar sua precisão'}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              {stats.accuracy >= 95
                ? `Precisão de ${stats.accuracy}% - Você está pronto para o próximo exercício!`
                : `Precisão de ${stats.accuracy}% - Pratique mais para atingir 95%`}
            </p>
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="flex gap-3">
        <Button
          onClick={handleReset}
          variant="outline"
          className="flex-1 gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Recomeçar
        </Button>
        {showFeedback && stats && stats.accuracy >= 95 && (
          <Button className="flex-1 bg-primary text-primary-foreground font-semibold rounded-lg transition-all duration-300 hover:scale-105">
            Próximo Exercício
          </Button>
        )}
      </div>
    </div>
  );
}
