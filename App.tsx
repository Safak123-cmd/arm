import React, { useState } from 'react';
import { GameState, Theme, Difficulty } from './types';
import { GameScreen } from './components/GameScreen';
import { Button } from './components/Button';
import { Rocket, Cat, Zap, Fish, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('MENU');
  const [selectedTheme, setSelectedTheme] = useState<Theme>(Theme.SPACE);
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>(Difficulty.EASY);

  const startGame = () => setGameState('PLAYING');
  const exitGame = () => setGameState('MENU');

  const themes = [
    { id: Theme.SPACE, icon: Rocket, label: 'Space', color: 'bg-indigo-500' },
    { id: Theme.ANIMALS, icon: Cat, label: 'Animals', color: 'bg-orange-500' },
    { id: Theme.SUPERHEROES, icon: Zap, label: 'Heroes', color: 'bg-red-500' },
    { id: Theme.OCEAN, icon: Fish, label: 'Ocean', color: 'bg-cyan-500' },
    { id: Theme.MAGIC, icon: Sparkles, label: 'Magic', color: 'bg-purple-500' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 p-4 font-sans">
      <div className="max-w-2xl mx-auto h-full min-h-[90vh] flex flex-col">
        
        {/* Header - Always visible unless playing? No, hide on play for focus */}
        {gameState === 'MENU' && (
          <div className="text-center py-10 space-y-4">
             <h1 className="text-5xl md:text-6xl font-black text-indigo-600 tracking-tight drop-shadow-sm">
               Math <span className="text-amber-500">Whiz</span>
             </h1>
             <p className="text-slate-600 text-lg md:text-xl font-medium">
               Learn addition with your AI buddy!
             </p>
          </div>
        )}

        {gameState === 'MENU' ? (
          <div className="flex-1 bg-white rounded-3xl shadow-xl p-6 md:p-8 space-y-8 border-b-8 border-indigo-200">
            
            {/* Theme Selection */}
            <section>
              <h3 className="text-xl font-bold text-slate-700 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">1</span>
                Pick a Theme
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {themes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setSelectedTheme(t.id)}
                    className={`
                      relative p-4 rounded-2xl border-2 transition-all duration-200 flex flex-col items-center gap-2
                      ${selectedTheme === t.id 
                        ? 'border-indigo-500 bg-indigo-50 scale-105 shadow-md' 
                        : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'}
                    `}
                  >
                    <div className={`p-3 rounded-full text-white ${t.color}`}>
                      <t.icon className="w-6 h-6" />
                    </div>
                    <span className="font-bold text-slate-700">{t.label}</span>
                    {selectedTheme === t.id && (
                      <div className="absolute top-2 right-2 w-4 h-4 bg-indigo-500 rounded-full border-2 border-white"></div>
                    )}
                  </button>
                ))}
              </div>
            </section>

            {/* Difficulty Selection */}
            <section>
              <h3 className="text-xl font-bold text-slate-700 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">2</span>
                Choose Level
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                 {(Object.values(Difficulty) as Difficulty[]).map((diff) => (
                   <button
                    key={diff}
                    onClick={() => setSelectedDifficulty(diff)}
                    className={`
                      py-3 px-4 rounded-xl font-bold border-b-4 transition-all active:scale-95
                      ${selectedDifficulty === diff
                        ? 'bg-amber-400 border-amber-600 text-white shadow-lg translate-y-[-2px]'
                        : 'bg-slate-100 border-slate-300 text-slate-500 hover:bg-slate-200'}
                    `}
                   >
                     {diff}
                   </button>
                 ))}
              </div>
            </section>

            <div className="pt-4">
               <Button 
                 size="xl" 
                 className="w-full shadow-xl shadow-indigo-200"
                 onClick={startGame}
               >
                 Start Playing! 🚀
               </Button>
            </div>

          </div>
        ) : (
          <GameScreen 
            theme={selectedTheme} 
            difficulty={selectedDifficulty} 
            onExit={exitGame} 
          />
        )}
        
        {/* Footer info */}
        <div className="mt-auto pt-6 text-center text-slate-400 text-sm">
           Powered by Google Gemini • Built for Learning
        </div>
      </div>
    </div>
  );
};

export default App;
