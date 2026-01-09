import React from 'react';

const RoundInstructionsScreen = ({ startPlayer, currentRound, totalRounds, onContinue }) => {
  return (
    <div className="w-full max-w-2xl p-4 sm:p-5">
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-orange-500/30 mb-4">
        <div className="text-center mb-4">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-4xl">🎭</span>
            <p className="text-orange-400 font-black text-xl sm:text-2xl">
              Ronda {currentRound} {totalRounds ? `de ${totalRounds}` : ''}
            </p>
          </div>
          <div className="flex items-center justify-center gap-2">
            <span className="text-3xl">🎲</span>
            <p className="text-cyan-400 font-bold text-base sm:text-lg">
              Comienza: {startPlayer.name || `Jugador ${startPlayer.id}`}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-orange-500/30 mb-4">
        <div className="flex items-start gap-3 mb-4">
          <span className="text-4xl">📋</span>
          <h3 className="text-xl sm:text-2xl font-black bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
            Instrucciones:
          </h3>
        </div>
        <ol className="space-y-3 text-gray-300 text-sm sm:text-base">
          <li className="flex items-start gap-3">
            <span className="font-black text-orange-400 text-lg">1.</span>
            <span>Cada jugador dice una palabra relacionada por turnos</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="font-black text-orange-400 text-lg">2.</span>
            <span>El impostor no sabe la palabra, solo tiene una pista</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="font-black text-orange-400 text-lg">3.</span>
            <span>
              Después de {totalRounds || 'las'} ronda{totalRounds !== 1 ? 's' : ''}, todos votan
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="font-black text-orange-400 text-lg">4.</span>
            <span>El más votado será acusado de impostor</span>
          </li>
        </ol>
      </div>

      <button
        onClick={onContinue}
        className="w-full py-4 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 hover:from-orange-600 hover:via-red-600 hover:to-pink-600 active:from-orange-700 active:via-red-700 active:to-pink-700 text-white rounded-xl font-black transition-all active:scale-95 shadow-xl min-h-[56px] text-lg flex items-center justify-center gap-2"
      >
        <span>🗳️</span>
        Ir a Votación
      </button>
    </div>
  );
};

export default RoundInstructionsScreen;

