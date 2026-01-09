import React, { useState } from 'react';
import { getHintForWord } from '../data/categories';

const PlayerRevealScreen = ({ player, currentWord, isImpostor, onNext, playerNumber, totalPlayers, customWords = [] }) => {
  const [wordRevealed, setWordRevealed] = useState(false);

  // Pantalla inicial - antes de revelar
  if (!wordRevealed) {
    return (
      <div className="w-full max-w-2xl p-4 sm:p-5">
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-orange-500/30">
          <div className="text-center mb-6">
            <p className="text-gray-400 text-sm mb-2">
              {playerNumber} de {totalPlayers}
            </p>
            <h2 className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 bg-clip-text text-transparent mb-4">
              {player.name || `Jugador ${playerNumber}`}
            </h2>
          </div>

          <div className="bg-orange-500/10 border-2 border-orange-500/50 rounded-xl p-4 mb-6">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-4xl">🔒</span>
            </div>
            <p className="text-orange-300 font-semibold text-center text-sm sm:text-base">
              ¡Mantén tu pantalla en privado!
            </p>
            <p className="text-gray-400 text-xs text-center mt-2">
              Asegúrate de que nadie más pueda ver tu información
            </p>
          </div>

          <button
            onClick={() => setWordRevealed(true)}
            className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 active:from-cyan-700 active:to-blue-800 text-white rounded-xl font-black transition-all active:scale-95 shadow-xl flex items-center justify-center gap-2 min-h-[56px] text-lg"
          >
            <span className="text-2xl">👀</span>
            Revelar Mi Información
          </button>
        </div>
      </div>
    );
  }

  // Pantalla con la palabra/pista revelada
  return (
    <div className="w-full max-w-2xl p-4 sm:p-5">
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-orange-500/30">
        <div className="text-center mb-6">
          <p className="text-gray-400 text-sm mb-2">
            {playerNumber} de {totalPlayers}
          </p>
          <h2 className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 bg-clip-text text-transparent mb-4">
            {player.name || `Jugador ${playerNumber}`}
          </h2>
        </div>

        {isImpostor ? (
          <div className="mb-6">
            <div className="text-center mb-4">
              <div className="text-7xl mb-3">🕵️</div>
              <h3 className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent mb-2">
                ¡ERES EL IMPOSTOR!
              </h3>
            </div>
            
            <div className="bg-red-500/10 border-2 border-red-500/50 rounded-xl p-6 mb-4">
              <p className="text-red-300 font-semibold mb-3 text-center">Tu pista es:</p>
              <p className="text-3xl sm:text-4xl font-black text-red-400 text-center">
                {currentWord ? getHintForWord(currentWord, customWords) : 'Cargando...'}
              </p>
            </div>

            <div className="bg-orange-500/10 border-2 border-orange-500/50 rounded-xl p-4 mb-4">
              <div className="flex items-start gap-3">
                <span className="text-3xl">💡</span>
                <div>
                  <p className="text-orange-400 font-bold text-sm sm:text-base mb-2">
                    TU PISTA:
                  </p>
                  <p className="text-orange-300 text-sm sm:text-base mb-2">
                    Puedes decir esta pista durante el juego si lo deseas.
                  </p>
                  <p className="text-gray-400 text-sm">
                    Escucha a los demás y trata de adivinar la palabra secreta
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mb-6">
            <div className="bg-green-500/10 border-2 border-green-500/50 rounded-xl p-6">
              <div className="flex items-center justify-center mb-4">
                <div className="bg-green-500/20 rounded-lg p-3">
                  <span className="text-4xl">✅</span>
                </div>
              </div>
              <p className="text-green-300 font-semibold mb-3 text-center">
                Tu palabra secreta es:
              </p>
              <p className="text-5xl sm:text-6xl font-black bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent text-center mb-4">
                {currentWord || 'Cargando...'}
              </p>
              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3 mt-3">
                <p className="text-green-300 text-sm text-center">
                  💡 Puedes decir esta palabra si quieres, pero trata de dar pistas relacionadas para no delatarte demasiado
                </p>
              </div>
              <p className="text-green-300 text-sm text-center mt-3">
                Encuentra al impostor observando quién no conoce la palabra
              </p>
            </div>
          </div>
        )}

        <button
          onClick={onNext}
          className="w-full py-4 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 hover:from-orange-600 hover:via-red-600 hover:to-pink-600 active:from-orange-700 active:via-red-700 active:to-pink-700 text-white rounded-xl font-black transition-all active:scale-95 shadow-xl min-h-[56px] text-lg flex items-center justify-center gap-2"
        >
          <span>✅</span>
          <span>{playerNumber < totalPlayers ? 'Pasar al Siguiente Jugador' : 'Comenzar Partida'}</span>
        </button>
      </div>
    </div>
  );
};

export default PlayerRevealScreen;

