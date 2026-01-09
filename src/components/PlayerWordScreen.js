import React from 'react';
import { getHintForWord } from '../data/categories';

const PlayerWordScreen = ({ player, currentWord, isImpostor, onWordSubmitted, roundNumber, playerIndex, totalPlayers, customWords = [] }) => {
  const handleDone = () => {
    // Solo marcamos que el jugador ya dijo su palabra (no guardamos la palabra)
    onWordSubmitted(player.id);
  };

  return (
    <div className="w-full max-w-2xl p-4 sm:p-5">
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-orange-500/30">
        <div className="text-center mb-6">
          <div className="text-5xl sm:text-6xl mb-4 animate-pulse">
            {isImpostor ? '🕵️' : '🎤'}
          </div>
          <h2 className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 bg-clip-text text-transparent mb-2">
            {player.name}
          </h2>
          <p className="text-gray-400 text-sm sm:text-base mb-2">
            Ronda {roundNumber}
          </p>
          <p className="text-orange-400 font-bold text-lg">
            Turno {playerIndex + 1} de {totalPlayers}
          </p>
        </div>

        <div className="bg-orange-500/10 border-2 border-orange-500/50 rounded-xl p-6 mb-6">
          <div className="text-center mb-4">
            <div className="text-6xl mb-3">🎯</div>
            <h3 className="text-2xl sm:text-3xl font-black text-orange-400 mb-2">
              Es Tu Turno
            </h3>
            <p className="text-orange-300 text-lg font-semibold">
              Di tu palabra en voz alta
            </p>
          </div>
        </div>

        <div className="bg-slate-800/50 rounded-xl p-6 mb-6 border border-orange-500/20">
          {isImpostor ? (
            <div>
              <div className="text-red-400 font-bold text-lg mb-2 flex items-center justify-center gap-2">
                <span>🕵️</span>
                <span>Eres el IMPOSTOR</span>
              </div>
              <p className="text-gray-300 mb-4 text-center">
                No conoces la palabra secreta. Tu pista es:
              </p>
              <div className="bg-red-500/20 border-2 border-red-500/50 rounded-lg p-4">
                <p className="text-red-300 font-bold text-2xl sm:text-3xl text-center">
                  {currentWord ? `💡 ${getHintForWord(currentWord, customWords)}` : 'Cargando...'}
                </p>
              </div>
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 mt-4">
                <p className="text-red-300 text-sm text-center">
                  💡 Puedes decir esta pista o intentar adivinar la palabra
                </p>
              </div>
            </div>
          ) : (
            <div>
              <div className="text-green-400 font-bold text-lg mb-2 flex items-center justify-center gap-2">
                <span>✅</span>
                <span>Jugador Normal</span>
              </div>
              <p className="text-gray-300 mb-4 text-center">
                Tu palabra secreta es:
              </p>
              <div className="bg-green-500/20 border-2 border-green-500/50 rounded-lg p-4">
                <p className="text-green-300 font-black text-4xl sm:text-5xl text-center">
                  {currentWord || 'Cargando...'}
                </p>
              </div>
              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3 mt-4">
                <p className="text-green-300 text-sm text-center">
                  💡 Di la palabra secreta o da pistas relacionadas
                </p>
              </div>
            </div>
          )}
        </div>

        <button
          onClick={handleDone}
          className="w-full py-5 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 active:from-orange-600 active:via-red-600 active:to-pink-600 text-white rounded-xl text-xl font-black transition-all active:scale-95 shadow-xl border-2 border-orange-400/50 min-h-[64px] flex items-center justify-center gap-2"
        >
          <span className="text-2xl">✅</span>
          <span>Ya di mi palabra</span>
        </button>
      </div>
    </div>
  );
};

export default PlayerWordScreen;
