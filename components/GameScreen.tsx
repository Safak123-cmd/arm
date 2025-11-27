import React, { useState, useEffect, useCallback } from 'react';
import { generateMathProblem } from '../services/geminiService';
import { Difficulty, Theme, MathProblem } from '../types';
import { Button } from './Button';
import { Sparkles, ArrowRight, RefreshCw, Star } from 'lucide-react';
import confetti from 'canvas-confetti';

interface GameScreenProps {
  theme: Theme;
  difficulty: Difficulty;
  onExit: () => void;
}

export const GameScreen: React.FC<GameScreenProps> = ({ theme, difficulty, onExit }) => {
  const [problem, setProblem] = useState<MathProblem | null>(null);
  const [loading, setLoading] = useState(true);
  const [userAnswer, setUserAnswer] = useState<string>('');
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  const fetchProblem = useCallback(async () => {
    setLoading(true);
    setFeedback(null);
    setUserAnswer('');
    try {
      const newProblem = await generateMathProblem(theme, difficulty);
      setProblem(newProblem);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [theme, difficulty]);

  useEffect(() => {
    fetchProblem();
  }, [fetchProblem]);

  const handleNumberClick = (num: number) => {
    if (feedback === 'correct') return; // Prevent input during success state
    if (userAnswer.length < 3) {
      setUserAnswer(prev => prev + num.toString());
    }
  };

  const handleBackspace = () => {
    if (feedback === 'correct') return;
    setUserAnswer(prev => prev.slice(0, -1));
  };

  const checkAnswer = () => {
    if (!problem || !userAnswer) return;

    const numAns = parseInt(userAnswer, 10);
    if (numAns === problem.answer) {
      setFeedback('correct');
      setScore(s => s + 10 + (streak * 2));
      setStreak(s => s + 1);
      
      // Trigger confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#4ade80', '#3b82f6', '#f472b6', '#fbbf24']
      });

      // Automatically load next question after delay
      setTimeout(() => {
        fetchProblem();
      }, 2500);

    } else {
      setFeedback('wrong');
      setStreak(0);
      
      // Gentle shake effect handled by CSS class 'animate-shake' on the input
      setTimeout(() => setFeedback(null), 1000);
      setUserAnswer('');
    }
  };

  if (loading && !problem) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-6">
        <div className="animate-bounce-slow text-6xl">
           {theme === Theme.SPACE ? '🚀' : 
            theme === Theme.ANIMALS ? '🦁' : 
            theme === Theme.MAGIC ? '✨' : 
            theme === Theme.OCEAN ? '🐳' : '🦸'}
        </div>
        <h2 className="text-2xl font-bold text-indigo-900">Making a new puzzle...</h2>
        <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!problem) return <div>Error loading game. <Button onClick={onExit}>Go Back</Button></div>;

  return (
    <div className="max-w-md mx-auto w-full flex flex-col h-full relative">
      {/* Header */}
      <div className="flex justify-between items-center p-4 bg-white/50 backdrop-blur-sm rounded-xl mb-4 border border-indigo-100 shadow-sm">
        <Button variant="outline" size="sm" onClick={onExit}>Exit</Button>
        <div className="flex items-center gap-2">
            <Star className={`w-6 h-6 ${streak > 1 ? 'text-yellow-400 fill-yellow-400' : 'text-slate-300'}`} />
            <span className="text-2xl font-bold text-indigo-900">{score}</span>
        </div>
      </div>

      {/* Question Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 bg-white rounded-3xl shadow-xl border-b-8 border-indigo-100 relative overflow-hidden">
        
        {/* Background Decorative Emojis */}
        <div className="absolute top-2 left-2 text-6xl opacity-10 select-none pointer-events-none">{problem.visualEmoji}</div>
        <div className="absolute bottom-2 right-2 text-6xl opacity-10 select-none pointer-events-none">{problem.visualEmoji}</div>

        <div className="text-center space-y-6 z-10 w-full">
           {/* Visual Representation */}
           <div className="flex flex-wrap justify-center gap-2 mb-4 min-h-[60px]">
             {Array.from({ length: problem.number1 }).map((_, i) => (
                <span key={`n1-${i}`} className="text-4xl animate-bounce-slow" style={{ animationDelay: `${i * 0.1}s` }}>{problem.visualEmoji}</span>
             ))}
             <span className="text-4xl text-slate-400 font-bold flex items-center mx-2">+</span>
             {Array.from({ length: problem.number2 }).map((_, i) => (
                <span key={`n2-${i}`} className="text-4xl animate-bounce-slow" style={{ animationDelay: `${(problem.number1 + i) * 0.1}s` }}>{problem.visualEmoji}</span>
             ))}
           </div>

           <h2 className="text-2xl md:text-3xl font-bold text-slate-700 leading-snug">
             {problem.questionText}
           </h2>
           
           <div className="flex items-center justify-center gap-4 text-5xl md:text-6xl font-black text-indigo-600 my-4">
              <span>{problem.number1}</span>
              <span>+</span>
              <span>{problem.number2}</span>
              <span>=</span>
              <div className={`
                min-w-[100px] h-[80px] border-4 rounded-xl flex items-center justify-center bg-indigo-50 
                ${feedback === 'correct' ? 'border-emerald-400 bg-emerald-50 text-emerald-600 scale-110' : 
                  feedback === 'wrong' ? 'border-rose-400 bg-rose-50 text-rose-600 animate-shake' : 'border-indigo-200'}
                transition-all duration-300
              `}>
                {userAnswer || "?"}
              </div>
           </div>
           
           {feedback === 'correct' && (
             <div className="absolute inset-0 bg-white/90 backdrop-blur-sm flex flex-col items-center justify-center rounded-3xl z-20 pop-in">
               <span className="text-8xl mb-4">🎉</span>
               <h3 className="text-4xl font-extrabold text-emerald-500 mb-2">Correct!</h3>
               <p className="text-xl text-slate-600 font-medium">"{problem.encouragement}"</p>
               <p className="text-sm text-slate-400 mt-4">Next puzzle coming...</p>
             </div>
           )}
        </div>
      </div>

      {/* Numpad Input */}
      <div className="mt-6 grid grid-cols-3 gap-3 p-2">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <Button 
            key={num} 
            variant="secondary" 
            size="lg" 
            onClick={() => handleNumberClick(num)}
            className="text-2xl h-16"
          >
            {num}
          </Button>
        ))}
        <Button 
            variant="danger" 
            size="lg" 
            onClick={handleBackspace}
            className="text-xl h-16 font-bold"
            aria-label="Delete"
        >
          ⌫
        </Button>
        <Button 
            variant="secondary" 
            size="lg" 
            onClick={() => handleNumberClick(0)}
            className="text-2xl h-16"
        >
          0
        </Button>
        <Button 
            variant="success" 
            size="lg" 
            onClick={checkAnswer}
            disabled={!userAnswer}
            className="text-xl h-16"
            aria-label="Submit"
        >
           <ArrowRight className="w-8 h-8" />
        </Button>
      </div>

      {/* Skip Button */}
      <div className="mt-4 flex justify-center">
         <button 
           onClick={fetchProblem} 
           className="text-indigo-400 hover:text-indigo-600 text-sm font-semibold flex items-center gap-1 transition-colors"
           disabled={loading}
         >
           <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
           Skip this problem
         </button>
      </div>
    </div>
  );
};
