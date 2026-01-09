import React, { useState } from 'react';

const PlayerNamesScreen = ({ numPlayers, onStartGame }) => {
  const [playerNames, setPlayerNames] = useState(
    Array.from({ length: numPlayers }, () => '')
  );

  const handleNameChange = (index, value) => {
    const newNames = [...playerNames];
    newNames[index] = value;
    setPlayerNames(newNames);
  };

  const handleClear = () => {
    setPlayerNames(
      Array.from({ length: numPlayers }, () => '')
    );
  };

  const handleStart = () => {
    onStartGame(playerNames);
  };

  return (
    <div className="w-full max-w-2xl p-4 sm:p-5">
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-orange-500/30">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">👥</span>
            <h2 className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 bg-clip-text text-transparent">
              Nombres de Jugadores
            </h2>
          </div>
          <p className="text-gray-400 text-sm sm:text-base">
            Personaliza los nombres de los jugadores
          </p>
        </div>

        <div className="space-y-3 mb-6">
          {playerNames.map((name, index) => (
            <div key={index}>
              <label className="block text-orange-400 font-bold mb-2 text-sm sm:text-base">
                Jugador {index + 1}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => handleNameChange(index, e.target.value)}
                placeholder={`Ingresa nombre del jugador ${index + 1}`}
                className="w-full px-4 py-3 bg-slate-700 border-2 border-slate-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-all text-base sm:text-lg"
              />
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleClear}
            className="px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 active:from-red-800 active:to-red-900 text-white rounded-xl font-bold transition-all active:scale-95 flex items-center justify-center gap-2 min-h-[48px] shadow-lg"
          >
            <span>🗑️</span>
            Limpiar
          </button>
          <button
            onClick={handleStart}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 hover:from-orange-600 hover:via-red-600 hover:to-pink-600 active:from-orange-700 active:via-red-700 active:to-pink-700 text-white rounded-xl font-black transition-all active:scale-95 min-h-[48px] text-lg shadow-xl"
          >
            🚀 Iniciar Juego
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayerNamesScreen;

