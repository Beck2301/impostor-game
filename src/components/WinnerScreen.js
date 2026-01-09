import React from 'react';

const WinnerScreen = ({ winner, players, scores, impostors, onNewGame, onBackToConfig }) => {
  const sortedPlayers = players
    .map(p => ({ ...p, score: scores[p.id] || 0 }))
    .sort((a, b) => b.score - a.score);

  return (
    <div className="w-full max-w-4xl p-4 sm:p-5">
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-orange-500/30">
        <div className="text-center mb-6">
          <div className="text-7xl sm:text-8xl mb-4">🏆</div>
          <h2 className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 bg-clip-text text-transparent mb-2">
            ¡Partida Terminada!
          </h2>
          <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl p-4 sm:p-6 mt-4">
            <p className="text-white font-bold text-xl sm:text-2xl mb-2">
              🎉 {winner.name} Gana 🎉
            </p>
            <p className="text-white/90 text-lg sm:text-xl">
              Puntuación: {scores[winner.id] || 0} puntos
            </p>
            {impostors.includes(winner.id) && (
              <p className="text-red-200 text-sm sm:text-base mt-2">
                🕵️ El impostor ganó esta vez
              </p>
            )}
          </div>
        </div>

        {/* Tabla de posiciones */}
        <div className="mb-6 bg-slate-800/50 rounded-xl p-4 border border-orange-500/20">
          <h3 className="text-orange-400 font-bold mb-4 text-center">Clasificación Final:</h3>
          <div className="space-y-2">
            {sortedPlayers.map((player, index) => (
              <div
                key={player.id}
                className={`flex justify-between items-center p-3 rounded-lg ${
                  player.id === winner.id
                    ? 'bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-2 border-yellow-500/50'
                    : 'bg-slate-700/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold text-orange-400 w-8">
                    {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-lg">
                      {impostors.includes(player.id) ? '🕵️' : '👤'}
                    </span>
                    <span className={`font-medium ${player.id === winner.id ? 'text-yellow-400' : 'text-gray-300'}`}>
                      {player.name}
                    </span>
                    {impostors.includes(player.id) && (
                      <span className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded">
                        Impostor
                      </span>
                    )}
                  </div>
                </div>
                <span className="text-orange-400 font-bold text-lg">
                  {player.score} pts
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={onNewGame}
            className="flex-1 py-4 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 active:from-orange-600 active:via-red-600 active:to-pink-600 text-white rounded-xl text-lg font-black transition-all active:scale-95 shadow-xl border-2 border-orange-400/50 min-h-[56px]"
          >
            🎮 Nueva Partida
          </button>
          <button
            onClick={onBackToConfig}
            className="flex-1 py-4 bg-gradient-to-r from-slate-700 to-slate-600 active:from-slate-600 active:to-slate-500 text-white rounded-xl text-lg font-black transition-all active:scale-95 shadow-xl min-h-[56px]"
          >
            ⚙️ Cambiar Configuración
          </button>
        </div>
      </div>
    </div>
  );
};

export default WinnerScreen;

