import React from 'react';

const StartPlayerScreen = ({ startPlayer, onContinue }) => {
  return (
    <div className="w-full max-w-2xl p-4 sm:p-5">
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-orange-500/30">
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-5xl animate-bounce">🎲</span>
            <h2 className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              ¿Quién comienza?
            </h2>
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 rounded-xl p-8 mb-6 shadow-xl border-2 border-orange-400/50">
          <p className="text-white text-3xl sm:text-4xl font-black text-center">
            {startPlayer.name || `Jugador ${startPlayer.id}`}
          </p>
        </div>

        <button
          onClick={onContinue}
          className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 active:from-cyan-700 active:to-blue-800 text-white rounded-xl font-black transition-all active:scale-95 shadow-xl min-h-[56px] text-lg"
        >
          ➡️ Continuar
        </button>
      </div>
    </div>
  );
};

export default StartPlayerScreen;

