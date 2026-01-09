import React from 'react';

const ResultsScreen = ({ players, votes, impostors, scores, onContinue, config, publicVote }) => {
  // Contar votos
  const voteCounts = {};
  players.forEach(player => {
    const targetId = votes[player.id];
    if (targetId) {
      voteCounts[targetId] = (voteCounts[targetId] || 0) + 1;
    }
  });

  const maxVotes = Math.max(...Object.values(voteCounts), 0);
  const mostVoted = Object.keys(voteCounts)
    .filter(id => voteCounts[id] === maxVotes)
    .map(id => parseInt(id));

  const accusedPlayer = mostVoted.length === 1 ? players.find(p => p.id === mostVoted[0]) : null;
  const wasCorrect = accusedPlayer && impostors.includes(accusedPlayer.id);

  return (
    <div className="w-full max-w-4xl p-4 sm:p-5">
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-orange-500/30">
        <div className="text-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 bg-clip-text text-transparent mb-4">
            📊 Resultados de la Votación
          </h2>
        </div>

        {/* Resultado de la votación */}
        <div className={`mb-6 p-6 rounded-xl border-2 ${
          wasCorrect
            ? 'bg-green-500/20 border-green-500/50'
            : accusedPlayer
            ? 'bg-red-500/20 border-red-500/50'
            : 'bg-yellow-500/20 border-yellow-500/50'
        }`}>
          {mostVoted.length === 0 ? (
            <div className="text-center">
              <div className="text-4xl mb-2">🤷</div>
              <p className="text-yellow-400 font-bold text-lg">No hubo consenso</p>
            </div>
          ) : mostVoted.length === 1 ? (
            <div className="text-center">
              <div className="text-4xl mb-2">{wasCorrect ? '✅' : '❌'}</div>
              <p className={`font-bold text-lg mb-2 ${wasCorrect ? 'text-green-400' : 'text-red-400'}`}>
                {wasCorrect ? '¡Correcto!' : 'Incorrecto'}
              </p>
              <p className="text-gray-300">
                Acusaron a <span className="font-bold text-white">{accusedPlayer.name}</span>
              </p>
              <p className="text-gray-400 text-sm mt-2">
                {wasCorrect ? 'Era el impostor' : 'No era el impostor'}
              </p>
            </div>
          ) : (
            <div className="text-center">
              <div className="text-4xl mb-2">🤷</div>
              <p className="text-yellow-400 font-bold text-lg">Empate en la votación</p>
              <p className="text-gray-300 text-sm mt-2">
                Varios jugadores recibieron {maxVotes} votos
              </p>
            </div>
          )}
        </div>

        {/* Votos detallados */}
        {publicVote && (
          <div className="mb-6 bg-slate-800/50 rounded-xl p-4 border border-orange-500/20">
            <h3 className="text-orange-400 font-bold mb-3">Votos:</h3>
            <div className="space-y-2">
              {players.map(player => {
                const voter = players.find(p => votes[p.id] === player.id);
                if (!voter) return null;
                return (
                  <div key={player.id} className="flex justify-between items-center text-sm">
                    <span className="text-gray-300">{voter.name}</span>
                    <span className="text-orange-400">→</span>
                    <span className="text-gray-300">{player.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Puntuación actualizada */}
        <div className="mb-6 bg-slate-800/50 rounded-xl p-4 border border-orange-500/20">
          <h3 className="text-orange-400 font-bold mb-3">Puntuación Actual:</h3>
          <div className="space-y-2">
            {players
              .map(p => ({ ...p, score: scores[p.id] || 0 }))
              .sort((a, b) => b.score - a.score)
              .map(player => (
                <div
                  key={player.id}
                  className="flex justify-between items-center p-2 bg-slate-700/50 rounded-lg"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">
                      {impostors.includes(player.id) ? '🕵️' : '👤'}
                    </span>
                    <span className="text-gray-300 font-medium">{player.name}</span>
                    {impostors.includes(player.id) && (
                      <span className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded">
                        Impostor
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-orange-400 font-bold text-lg">
                      {scores[player.id] || 0}
                    </span>
                    <span className="text-gray-500 text-sm">/ {config.pointsToWin}</span>
                  </div>
                </div>
              ))}
          </div>
        </div>

        <button
          onClick={onContinue}
          className="w-full py-4 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 active:from-orange-600 active:via-red-600 active:to-pink-600 text-white rounded-xl text-lg font-black transition-all active:scale-95 shadow-xl border-2 border-orange-400/50 min-h-[56px]"
        >
          Continuar al Siguiente Round
        </button>
      </div>
    </div>
  );
};

export default ResultsScreen;

