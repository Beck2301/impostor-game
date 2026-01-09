import React from 'react';

const VotingScreen = ({ players, votes, onVote, publicVote, currentPlayerId, config }) => {
  const hasVoted = votes[currentPlayerId] !== undefined;

  return (
    <div className="w-full max-w-4xl p-4 sm:p-5">
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-orange-500/30">
        <div className="text-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 bg-clip-text text-transparent mb-2">
            🗳️ Votación
          </h2>
          <p className="text-gray-300 text-sm sm:text-base">
            Vota por quién crees que es el impostor
          </p>
        </div>

        {hasVoted ? (
          <div className="text-center">
            <div className="text-6xl mb-4">✅</div>
            <p className="text-gray-300 mb-2">
              Has votado por: <span className="text-orange-400 font-bold text-xl">
                {players.find(p => p.id === votes[currentPlayerId])?.name}
              </span>
            </p>
            {publicVote && (
              <div className="mt-6 bg-slate-800/50 rounded-xl p-4 border border-orange-500/20">
                <h3 className="text-orange-400 font-bold mb-3">Votos Públicos:</h3>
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
            <p className="text-gray-400 text-sm mt-4">
              Espera a que todos voten...
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {players
              .filter(p => p.id !== currentPlayerId)
              .map(player => (
                <button
                  key={player.id}
                  onClick={() => onVote(currentPlayerId, player.id)}
                  className="p-4 sm:p-5 bg-slate-700 hover:bg-slate-600 active:bg-slate-500 border-2 border-slate-600 hover:border-orange-500/50 rounded-xl transition-all active:scale-95 text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-3xl sm:text-4xl">👤</div>
                    <div>
                      <div className="text-white font-bold text-lg sm:text-xl">{player.name}</div>
                      <div className="text-gray-400 text-sm">Click para votar</div>
                    </div>
                  </div>
                </button>
              ))}
          </div>
        )}

        <div className="mt-6 pt-6 border-t border-slate-700">
          <div className="flex flex-wrap gap-2 justify-center">
            {players.map(player => (
              <div
                key={player.id}
                className={`px-3 py-1 rounded-lg text-xs sm:text-sm ${
                  votes[player.id] !== undefined
                    ? 'bg-green-500/20 text-green-400 border border-green-500/50'
                    : 'bg-slate-700 text-gray-400 border border-slate-600'
                }`}
              >
                {player.name}: {votes[player.id] !== undefined ? '✓' : '⏳'}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VotingScreen;

