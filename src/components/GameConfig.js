import React, { useState } from 'react';
import { categories } from '../data/categories';

const GameConfig = ({ onStartGame, onShowRules }) => {
  const [gameMode, setGameMode] = useState('classic'); // 'classic' o 'special'
  const [numPlayers, setNumPlayers] = useState(4);
  const [pointsToWin, setPointsToWin] = useState(4);
  const [roundsBeforeVote, setRoundsBeforeVote] = useState(1); // null = infinito
  const [publicVote, setPublicVote] = useState(false);
  const [extraRound, setExtraRound] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState(
    Object.keys(categories).slice(0, 7)
  );
  const [difficulty, setDifficulty] = useState('media');
  
  // Modo especiales
  const [specialModeType, setSpecialModeType] = useState('random'); // 'random' o 'host'
  const [numImpostors, setNumImpostors] = useState(1); // 0, 1, 2, o 'all'
  
  // Modo de palabras: 'categories' o 'custom'
  const [wordsMode, setWordsMode] = useState('categories'); // 'categories' o 'custom'
  
  // Palabras personalizadas (array de objetos {word: string, hint: string})
  const [customWords, setCustomWords] = useState([]);
  const [newWordInput, setNewWordInput] = useState('');
  const [newHintInput, setNewHintInput] = useState('');

  const categoryKeys = Object.keys(categories);
  const selectedCount = selectedCategories.length;

  const handleCategoryToggle = (categoryKey) => {
    setSelectedCategories(prev => {
      if (prev.includes(categoryKey)) {
        return prev.filter(key => key !== categoryKey);
      } else {
        return [...prev, categoryKey];
      }
    });
  };

  const handleSelectAll = () => {
    setSelectedCategories(categoryKeys);
  };

  const handleSelectNone = () => {
    setSelectedCategories([]);
  };

  const handleAddCustomWord = () => {
    if (!newWordInput.trim()) {
      alert('Por favor ingresa una palabra');
      return;
    }
    if (!newHintInput.trim()) {
      alert('Por favor ingresa una pista para el impostor');
      return;
    }
    
    const word = newWordInput.trim();
    const hint = newHintInput.trim();
    
    // Verificar que la palabra no esté ya agregada
    if (customWords.some(cw => cw.word.toLowerCase() === word.toLowerCase())) {
      alert('Esta palabra ya está agregada');
      return;
    }
    
    setCustomWords(prev => [...prev, { word, hint }]);
    setNewWordInput('');
    setNewHintInput('');
  };

  const handleRemoveCustomWord = (wordToRemove) => {
    setCustomWords(prev => prev.filter(cw => cw.word !== wordToRemove));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && e.target.type === 'text') {
      // Si estamos en el campo de palabra, ir al de pista
      if (e.target.placeholder.includes('palabra')) {
        document.querySelector('input[placeholder*="pista"]')?.focus();
      } else {
        // Si estamos en el campo de pista, agregar
        handleAddCustomWord();
      }
    }
  };

  const handleStart = () => {
    // Validar según el modo de palabras seleccionado
    if (wordsMode === 'categories') {
      if (selectedCategories.length === 0) {
        alert('Por favor selecciona al menos una categoría');
        return;
      }
    } else if (wordsMode === 'custom') {
      if (customWords.length === 0) {
        alert('Por favor agrega al menos una palabra personalizada');
        return;
      }
    }

    // Validar número de impostores según modo
    if (gameMode === 'special') {
      if (specialModeType === 'host') {
        if (numImpostors === 'all' && numPlayers < 3) {
          alert('Se necesitan al menos 3 jugadores para el modo "Todos Impostores"');
          return;
        }
        if (numImpostors === 2 && numPlayers < 4) {
          alert('Se necesitan al menos 4 jugadores para tener 2 impostores');
          return;
        }
        if (numImpostors === 0 && numPlayers < 3) {
          alert('Se necesitan al menos 3 jugadores para el modo "Sin Impostores"');
          return;
        }
      }
    }

    onStartGame({
      gameMode,
      numPlayers,
      pointsToWin,
      roundsBeforeVote,
      publicVote,
      extraRound,
      selectedCategories: wordsMode === 'categories' ? selectedCategories : [],
      difficulty,
      customWords: wordsMode === 'custom' ? customWords : [], // Array de {word, hint}
      specialModeType: gameMode === 'special' ? specialModeType : null,
      numImpostors: gameMode === 'special' ? numImpostors : 1
    });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'IMPOSTOR - Encuentra al impostor',
        text: '¡Juega IMPOSTOR conmigo!',
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('¡Enlace copiado al portapapeles!');
    }
  };

  return (
    <div className="w-full max-w-3xl p-2 sm:p-5">
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-2xl border-2 border-orange-500/30">
        <div className="text-center mb-6 sm:mb-8">
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-2 sm:mb-3">
            <div className="text-3xl sm:text-4xl md:text-5xl animate-pulse">🕵️</div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 bg-clip-text text-transparent">
              IMPOSTOR
            </h1>
          </div>
          <p className="text-gray-300 mb-4 sm:mb-6 text-sm sm:text-base md:text-lg font-medium px-2">Encuentra al impostor entre ustedes</p>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 justify-center items-stretch sm:items-center px-2">
            <button 
              className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 active:scale-95 text-white px-4 sm:px-6 py-3 sm:py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg text-sm sm:text-base min-h-[48px]"
              onClick={onShowRules}
            >
              <span>📖</span>
              Reglamento
            </button>
            <button 
              className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 active:scale-95 text-white px-4 sm:px-6 py-3 sm:py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg text-sm sm:text-base min-h-[48px]"
              onClick={handleShare}
            >
              <span>🔗</span>
              Compartir
            </button>
          </div>
        </div>

        {/* Selección de Modo de Juego */}
        <div className="mb-6 sm:mb-8 p-4 sm:p-6 bg-slate-800/50 rounded-xl sm:rounded-2xl border border-orange-500/20">
          <h3 className="text-lg sm:text-xl font-bold text-orange-400 mb-3 sm:mb-4 flex items-center gap-2">
            <span className="text-xl sm:text-2xl">🎮</span>
            <span>Modo de Juego</span>
          </h3>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <button
              className={`p-4 sm:p-5 rounded-xl font-bold transition-all border-2 active:scale-95 min-h-[100px] sm:min-h-[120px] ${
                gameMode === 'classic'
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 border-orange-400 text-white shadow-lg'
                  : 'bg-slate-700 border-slate-600 text-gray-300 active:border-orange-500/50'
              }`}
              onClick={() => setGameMode('classic')}
            >
              <div className="text-2xl sm:text-3xl mb-2">⚡</div>
              <div className="text-base sm:text-lg">Clásico</div>
              <div className="text-xs sm:text-sm mt-1 opacity-80">1 Impostor</div>
            </button>
            <button
              className={`p-4 sm:p-5 rounded-xl font-bold transition-all border-2 active:scale-95 min-h-[100px] sm:min-h-[120px] ${
                gameMode === 'special'
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 border-pink-400 text-white shadow-lg'
                  : 'bg-slate-700 border-slate-600 text-gray-300 active:border-pink-500/50'
              }`}
              onClick={() => setGameMode('special')}
            >
              <div className="text-2xl sm:text-3xl mb-2">🌟</div>
              <div className="text-base sm:text-lg">Especiales</div>
              <div className="text-xs sm:text-sm mt-1 opacity-80">Variantes</div>
            </button>
          </div>

          {/* Configuración de Modo Especiales */}
          {gameMode === 'special' && (
            <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-slate-700 space-y-4">
              <div>
                <h4 className="text-base sm:text-lg font-semibold text-pink-400 mb-3">Tipo de Asignación</h4>
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                <button
                  className={`p-3 sm:p-4 rounded-lg font-semibold transition-all border-2 active:scale-95 min-h-[60px] ${
                    specialModeType === 'random'
                      ? 'bg-pink-600 border-pink-400 text-white'
                      : 'bg-slate-700 border-slate-600 text-gray-300 active:border-pink-500/50'
                  }`}
                  onClick={() => setSpecialModeType('random')}
                >
                  <span className="text-lg sm:text-xl">🎲</span>
                  <div className="text-sm sm:text-base mt-1">Aleatorio</div>
                </button>
                <button
                  className={`p-3 sm:p-4 rounded-lg font-semibold transition-all border-2 active:scale-95 min-h-[60px] ${
                    specialModeType === 'host'
                      ? 'bg-pink-600 border-pink-400 text-white'
                      : 'bg-slate-700 border-slate-600 text-gray-300 active:border-pink-500/50'
                  }`}
                  onClick={() => setSpecialModeType('host')}
                >
                  <span className="text-lg sm:text-xl">👑</span>
                  <div className="text-sm sm:text-base mt-1">Host Elige</div>
                </button>
              </div>
              </div>

              {specialModeType === 'host' && (
                <div>
                  <h4 className="text-base sm:text-lg font-semibold text-pink-400 mb-3">Número de Impostores</h4>
                  <div className="grid grid-cols-4 gap-2">
                    <button
                      className={`p-3 sm:p-4 rounded-lg font-semibold transition-all border-2 active:scale-95 min-h-[80px] ${
                        numImpostors === 0
                          ? 'bg-red-600 border-red-400 text-white'
                          : 'bg-slate-700 border-slate-600 text-gray-300 active:border-red-500/50'
                      }`}
                      onClick={() => setNumImpostors(0)}
                    >
                      <div className="text-xl sm:text-2xl mb-1">🚫</div>
                      <div className="text-xs">Ninguno</div>
                    </button>
                    <button
                      className={`p-3 sm:p-4 rounded-lg font-semibold transition-all border-2 active:scale-95 min-h-[80px] ${
                        numImpostors === 1
                          ? 'bg-orange-600 border-orange-400 text-white'
                          : 'bg-slate-700 border-slate-600 text-gray-300 active:border-orange-500/50'
                      }`}
                      onClick={() => setNumImpostors(1)}
                    >
                      <div className="text-xl sm:text-2xl mb-1">🕵️</div>
                      <div className="text-xs">1</div>
                    </button>
                    <button
                      className={`p-3 sm:p-4 rounded-lg font-semibold transition-all border-2 active:scale-95 min-h-[80px] ${
                        numImpostors === 2
                          ? 'bg-red-600 border-red-400 text-white'
                          : 'bg-slate-700 border-slate-600 text-gray-300 active:border-red-500/50'
                      }`}
                      onClick={() => setNumImpostors(2)}
                    >
                      <div className="text-xl sm:text-2xl mb-1">🕵️🕵️</div>
                      <div className="text-xs">2</div>
                    </button>
                    <button
                      className={`p-3 sm:p-4 rounded-lg font-semibold transition-all border-2 active:scale-95 min-h-[80px] ${
                        numImpostors === 'all'
                          ? 'bg-purple-600 border-purple-400 text-white'
                          : 'bg-slate-700 border-slate-600 text-gray-300 active:border-purple-500/50'
                      }`}
                      onClick={() => setNumImpostors('all')}
                    >
                      <div className="text-xl sm:text-2xl mb-1">👥</div>
                      <div className="text-xs">Todos</div>
                    </button>
                  </div>
                </div>
              )}

              {specialModeType === 'random' && (
                <div className="bg-pink-500/10 border border-pink-500/30 rounded-lg p-4">
                  <p className="text-pink-300 text-sm">
                    🎲 Los roles se asignarán aleatoriamente. Puede haber 0, 1, 2 o todos como impostores.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4 sm:gap-6 space-y-4 sm:space-y-6">
          {/* Número de Jugadores - Botones grandes */}
          <div className="p-4 sm:p-6 bg-slate-800/50 rounded-xl sm:rounded-2xl border border-orange-500/20">
            <div className="flex items-center gap-2 sm:gap-3 font-bold text-orange-400 mb-3 sm:mb-4">
              <span className="text-2xl sm:text-3xl">👥</span>
              <span className="text-base sm:text-lg md:text-xl">Número de Jugadores</span>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 sm:gap-3">
              {[3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                <button
                  key={num}
                  onClick={() => setNumPlayers(num)}
                  className={`relative p-3 sm:p-4 rounded-xl font-black text-xl sm:text-2xl transition-all transform active:scale-95 min-h-[50px] sm:min-h-[60px] ${
                    numPlayers === num
                      ? 'bg-gradient-to-br from-orange-500 to-red-500 text-white shadow-xl ring-2 sm:ring-4 ring-orange-400/50'
                      : 'bg-slate-700 text-gray-400 active:bg-slate-600 active:text-orange-400'
                  }`}
                >
                  {num}
                  {numPlayers === num && (
                    <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 bg-green-500 rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-white text-xs">
                      ✓
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Puntos para ganar - Botones grandes */}
          <div className="p-4 sm:p-6 bg-slate-800/50 rounded-xl sm:rounded-2xl border border-orange-500/20">
            <div className="flex items-center gap-2 sm:gap-3 font-bold text-orange-400 mb-3 sm:mb-4">
              <span className="text-2xl sm:text-3xl">🏆</span>
              <span className="text-base sm:text-lg md:text-xl">Puntos para Ganar</span>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 sm:gap-3">
              {[3, 4, 5, 6, 7, 8, 9, 10].map(points => (
                <button
                  key={points}
                  onClick={() => setPointsToWin(points)}
                  className={`relative p-3 sm:p-4 rounded-xl font-black text-xl sm:text-2xl transition-all transform active:scale-95 min-h-[50px] sm:min-h-[60px] ${
                    pointsToWin === points
                      ? 'bg-gradient-to-br from-yellow-500 to-orange-500 text-white shadow-xl ring-2 sm:ring-4 ring-yellow-400/50'
                      : 'bg-slate-700 text-gray-400 active:bg-slate-600 active:text-yellow-400'
                  }`}
                >
                  {points}
                  {pointsToWin === points && (
                    <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 bg-green-500 rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-white text-xs">
                      ✓
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Rondas antes de votar - Botones grandes */}
          <div className="p-4 sm:p-6 bg-slate-800/50 rounded-xl sm:rounded-2xl border border-orange-500/20">
            <div className="flex items-center gap-2 sm:gap-3 font-bold text-orange-400 mb-3 sm:mb-4">
              <span className="text-2xl sm:text-3xl">🔄</span>
              <span className="text-base sm:text-lg md:text-xl">Rondas antes de Votar</span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3">
              {[1, 2, 3, 4, 5].map(rounds => (
                <button
                  key={rounds}
                  onClick={() => setRoundsBeforeVote(rounds)}
                  className={`relative p-3 sm:p-4 md:p-5 rounded-xl font-black text-base sm:text-lg md:text-xl transition-all transform active:scale-95 min-h-[80px] sm:min-h-[100px] ${
                    roundsBeforeVote === rounds
                      ? 'bg-gradient-to-br from-cyan-500 to-blue-500 text-white shadow-xl ring-2 sm:ring-4 ring-cyan-400/50'
                      : 'bg-slate-700 text-gray-400 active:bg-slate-600 active:text-cyan-400'
                  }`}
                >
                  <div className="text-xl sm:text-2xl mb-1">{rounds === 1 ? '⚡' : '🔄'}</div>
                  {rounds}
                  <div className="text-xs mt-1 opacity-80">{rounds === 1 ? 'ronda' : 'rondas'}</div>
                  {roundsBeforeVote === rounds && (
                    <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 bg-green-500 rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-white text-xs">
                      ✓
                    </div>
                  )}
                </button>
              ))}
              <button
                onClick={() => setRoundsBeforeVote(null)}
                className={`relative p-3 sm:p-4 md:p-5 rounded-xl font-black text-base sm:text-lg transition-all transform active:scale-95 min-h-[80px] sm:min-h-[100px] ${
                  roundsBeforeVote === null
                    ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-xl ring-2 sm:ring-4 ring-purple-400/50'
                    : 'bg-slate-700 text-gray-400 active:bg-slate-600 active:text-purple-400'
                }`}
              >
                <div className="text-2xl sm:text-3xl mb-1">∞</div>
                <div className="text-xs mt-1 opacity-80">Infinito</div>
                {roundsBeforeVote === null && (
                  <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 bg-green-500 rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-white text-xs">
                    ✓
                  </div>
                )}
              </button>
            </div>
            {roundsBeforeVote === null && (
              <div className="mt-3 sm:mt-4 p-2 sm:p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg">
                <p className="text-purple-300 text-xs sm:text-sm text-center">
                  ♾️ Los jugadores pueden decir palabras indefinidamente hasta que decidan votar
                </p>
              </div>
            )}
          </div>

          {/* Opciones adicionales - Toggle switches modernos */}
          <div className="p-4 sm:p-6 bg-slate-800/50 rounded-xl sm:rounded-2xl border border-orange-500/20">
            <div className="space-y-3 sm:space-y-4">
              <div 
                onClick={() => setPublicVote(!publicVote)}
                className="flex items-center justify-between p-3 sm:p-4 rounded-xl cursor-pointer transition-all active:bg-slate-700/50 min-h-[60px]"
              >
                <div className="flex items-center gap-2 sm:gap-3 flex-1">
                  <span className="text-xl sm:text-2xl">🗳️</span>
                  <div className="flex-1">
                    <div className="font-bold text-orange-400 text-sm sm:text-base">Voto Público</div>
                    <div className="text-xs sm:text-sm text-gray-400">Muestra quién votó por quién</div>
                  </div>
                </div>
                <div className={`relative w-12 h-7 sm:w-14 sm:h-8 rounded-full transition-all flex-shrink-0 ${
                  publicVote ? 'bg-gradient-to-r from-green-500 to-emerald-500' : 'bg-slate-700'
                }`}>
                  <div className={`absolute top-0.5 left-0.5 sm:top-1 sm:left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                    publicVote ? 'translate-x-5 sm:translate-x-6' : 'translate-x-0'
                  }`}></div>
                </div>
              </div>

              <div 
                onClick={() => setExtraRound(!extraRound)}
                className="flex items-center justify-between p-3 sm:p-4 rounded-xl cursor-pointer transition-all active:bg-slate-700/50 min-h-[60px]"
              >
                <div className="flex items-center gap-2 sm:gap-3 flex-1">
                  <span className="text-xl sm:text-2xl">➕</span>
                  <div className="flex-1">
                    <div className="font-bold text-orange-400 text-sm sm:text-base">Ronda Extra</div>
                    <div className="text-xs sm:text-sm text-gray-400">Si no hay mayoría en la votación</div>
                  </div>
                </div>
                <div className={`relative w-12 h-7 sm:w-14 sm:h-8 rounded-full transition-all flex-shrink-0 ${
                  extraRound ? 'bg-gradient-to-r from-pink-500 to-purple-500' : 'bg-slate-700'
                }`}>
                  <div className={`absolute top-0.5 left-0.5 sm:top-1 sm:left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                    extraRound ? 'translate-x-5 sm:translate-x-6' : 'translate-x-0'
                  }`}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Modo de Palabras - Dos opciones separadas */}
          <div className="p-4 sm:p-6 bg-slate-800/50 rounded-xl sm:rounded-2xl border border-orange-500/20">
            <h3 className="text-lg sm:text-xl font-bold text-orange-400 flex items-center gap-2 mb-4">
              <span className="text-xl sm:text-2xl">🎲</span>
              <span>Modo de Palabras</span>
            </h3>

            {/* Selección de modo */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6">
              <button
                onClick={() => {
                  setWordsMode('categories');
                  // Limpiar palabras personalizadas al cambiar a modo categorías
                  setCustomWords([]);
                }}
                className={`p-4 sm:p-5 rounded-xl font-bold transition-all border-2 active:scale-95 min-h-[100px] sm:min-h-[120px] ${
                  wordsMode === 'categories'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 border-cyan-400 text-white shadow-lg'
                    : 'bg-slate-700 border-slate-600 text-gray-300 active:border-cyan-500/50'
                }`}
              >
                <div className="text-2xl sm:text-3xl mb-2">📚</div>
                <div className="text-base sm:text-lg">Aleatorias</div>
                <div className="text-xs sm:text-sm mt-1 opacity-80">Por Categorías</div>
              </button>
              <button
                onClick={() => {
                  setWordsMode('custom');
                  // Limpiar selección de categorías al cambiar a modo personalizado
                  setSelectedCategories([]);
                }}
                className={`p-4 sm:p-5 rounded-xl font-bold transition-all border-2 active:scale-95 min-h-[100px] sm:min-h-[120px] ${
                  wordsMode === 'custom'
                    ? 'bg-gradient-to-r from-pink-500 to-purple-500 border-pink-400 text-white shadow-lg'
                    : 'bg-slate-700 border-slate-600 text-gray-300 active:border-pink-500/50'
                }`}
              >
                <div className="text-2xl sm:text-3xl mb-2">✨</div>
                <div className="text-base sm:text-lg">Personalizadas</div>
                <div className="text-xs sm:text-sm mt-1 opacity-80">Tus Palabras</div>
              </button>
            </div>

            {/* Contenido según modo seleccionado */}
            {wordsMode === 'categories' ? (
              <div>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 mb-3 sm:mb-4">
                  <h4 className="text-base sm:text-lg font-bold text-cyan-400 flex items-center gap-2">
                    <span>📚</span>
                    <span>Selecciona Categorías</span>
                    <span className="text-pink-400 text-sm sm:text-base">({selectedCount}/{categoryKeys.length})</span>
                  </h4>
                  <div className="flex gap-2 w-full sm:w-auto">
                    <button 
                      className="flex-1 sm:flex-none bg-gradient-to-r from-emerald-500 to-teal-500 active:from-emerald-600 active:to-teal-600 text-white px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all active:scale-95 min-h-[40px]"
                      onClick={handleSelectAll}
                    >
                      ✓ Todas
                    </button>
                    <button 
                      className="flex-1 sm:flex-none bg-slate-700 active:bg-slate-600 text-gray-300 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all active:scale-95 min-h-[40px]"
                      onClick={handleSelectNone}
                    >
                      ✗ Ninguna
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3 max-h-[300px] sm:max-h-[400px] overflow-y-auto custom-scrollbar p-2">
                  {categoryKeys.map(categoryKey => {
                    const category = categories[categoryKey];
                    const isSelected = selectedCategories.includes(categoryKey);
                    return (
                      <button
                        key={categoryKey}
                        onClick={() => handleCategoryToggle(categoryKey)}
                        className={`relative p-3 sm:p-4 rounded-xl transition-all transform active:scale-95 min-h-[100px] sm:min-h-[120px] ${
                          isSelected 
                            ? 'bg-gradient-to-br from-cyan-500 to-blue-500 border-2 sm:border-4 border-cyan-300 shadow-xl' 
                            : 'bg-slate-700 border-2 border-slate-600 active:border-cyan-500/50'
                        }`}
                      >
                        {isSelected && (
                          <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 bg-green-500 rounded-full w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center text-white font-bold shadow-lg z-10 text-xs sm:text-sm">
                            ✓
                          </div>
                        )}
                        <div className="text-center">
                          <div className="text-3xl sm:text-4xl mb-1 sm:mb-2">{category.icon}</div>
                          <div className={`font-bold text-xs sm:text-sm ${isSelected ? 'text-white' : 'text-gray-300'}`}>
                            {category.name}
                          </div>
                          <div className={`text-xs mt-1 ${isSelected ? 'text-cyan-100' : 'text-gray-500'}`}>
                            {category.count} palabras
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div>
                <h4 className="text-base sm:text-lg font-bold text-pink-400 flex items-center gap-2 mb-3">
                  <span>✨</span>
                  <span>Palabras Personalizadas</span>
                  {customWords.length > 0 && (
                    <span className="text-purple-400 text-sm sm:text-base">({customWords.length})</span>
                  )}
                </h4>

                {/* Mensaje importante sobre quién debe agregar las palabras */}
                <div className="bg-purple-500/10 border-2 border-purple-500/50 rounded-xl p-4 mb-4">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">⚠️</span>
                    <div>
                      <p className="text-purple-300 font-bold text-sm sm:text-base mb-1">
                        Importante:
                      </p>
                      <p className="text-purple-200 text-xs sm:text-sm">
                        Las palabras personalizadas deben ser agregadas por alguien que <strong className="text-purple-300">NO esté jugando</strong>, para que nadie sepa qué palabra recibirá cada jugador. <strong className="text-purple-300">Cada palabra debe tener su pista</strong> para el impostor.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3 mb-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Palabra:</label>
                    <input
                      type="text"
                      value={newWordInput}
                      onChange={(e) => setNewWordInput(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Escribe la palabra secreta"
                      className="w-full px-3 sm:px-4 py-3 bg-slate-700 border-2 border-slate-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 transition-all text-sm sm:text-base min-h-[48px]"
                      autoFocus
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Pista para el impostor:</label>
                    <input
                      type="text"
                      value={newHintInput}
                      onChange={(e) => setNewHintInput(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Escribe una pista sobre esta palabra"
                      className="w-full px-3 sm:px-4 py-3 bg-slate-700 border-2 border-slate-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 transition-all text-sm sm:text-base min-h-[48px]"
                    />
                  </div>
                  <button
                    onClick={handleAddCustomWord}
                    className="w-full px-4 sm:px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 active:from-pink-600 active:to-purple-600 text-white rounded-xl font-bold transition-all active:scale-95 shadow-lg flex items-center justify-center gap-2 min-h-[48px] text-sm sm:text-base"
                  >
                    <span>➕</span>
                    Agregar Palabra y Pista
                  </button>
                </div>

                {customWords.length > 0 ? (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm text-gray-400">Palabras agregadas:</p>
                      <button
                        onClick={() => {
                          setCustomWords([]);
                          setNewWordInput('');
                          setNewHintInput('');
                        }}
                        className="text-xs text-red-400 hover:text-red-300 font-semibold transition-colors"
                      >
                        Limpiar todo
                      </button>
                    </div>
                    <div className="space-y-2 max-h-[300px] overflow-y-auto custom-scrollbar p-2">
                      {customWords.map((cw, index) => (
                        <div
                          key={index}
                          className="group relative p-3 bg-gradient-to-r from-pink-500/20 to-purple-500/20 border-2 border-pink-500/50 rounded-lg hover:border-pink-400 transition-all"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1">
                              <p className="text-pink-300 font-bold text-sm mb-1">
                                {cw.word}
                              </p>
                              <p className="text-purple-200 text-xs">
                                💡 Pista: {cw.hint}
                              </p>
                            </div>
                            <button
                              onClick={() => handleRemoveCustomWord(cw.word)}
                              className="text-red-400 hover:text-red-300 transition-colors opacity-0 group-hover:opacity-100 flex-shrink-0"
                              title="Eliminar"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-4 text-gray-400 text-sm">
                    <p>💡 Agrega tus propias palabras personalizadas</p>
                    <p className="text-xs mt-1">Cada palabra debe incluir una pista para el impostor</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Dificultad - Solo se muestra cuando se usan categorías */}
          {wordsMode === 'categories' && (
            <div className="p-4 sm:p-6 bg-slate-800/50 rounded-xl sm:rounded-2xl border border-orange-500/20">
              <h3 className="text-lg sm:text-xl font-bold text-orange-400 flex items-center gap-2 mb-3 sm:mb-4">
                <span className="text-xl sm:text-2xl">⚡</span>
                <span>Dificultad</span>
              </h3>
              <div className="grid grid-cols-3 gap-2 sm:gap-4">
                <button
                  onClick={() => setDifficulty('facil')}
                  className={`relative p-4 sm:p-6 rounded-xl sm:rounded-2xl font-bold transition-all transform active:scale-95 min-h-[120px] sm:min-h-[150px] ${
                    difficulty === 'facil' 
                      ? 'bg-gradient-to-br from-green-500 to-emerald-500 border-2 sm:border-4 border-green-300 text-white shadow-xl' 
                      : 'bg-slate-700 border-2 border-slate-600 text-gray-300 active:border-green-500/50'
                  }`}
                >
                  {difficulty === 'facil' && (
                    <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 bg-green-500 rounded-full w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center text-white font-bold shadow-lg text-xs sm:text-sm">
                      ✓
                    </div>
                  )}
                  <div className="text-4xl sm:text-5xl mb-2 sm:mb-3">😊</div>
                  <div className="text-base sm:text-lg md:text-xl mb-1">Fácil</div>
                  <div className={`text-xs ${difficulty === 'facil' ? 'text-green-100' : 'text-gray-500'}`}>
                    Palabras simples
                  </div>
                </button>
                <button
                  onClick={() => setDifficulty('media')}
                  className={`relative p-4 sm:p-6 rounded-xl sm:rounded-2xl font-bold transition-all transform active:scale-95 min-h-[120px] sm:min-h-[150px] ${
                    difficulty === 'media' 
                      ? 'bg-gradient-to-br from-yellow-500 to-orange-500 border-2 sm:border-4 border-yellow-300 text-white shadow-xl' 
                      : 'bg-slate-700 border-2 border-slate-600 text-gray-300 active:border-yellow-500/50'
                  }`}
                >
                  {difficulty === 'media' && (
                    <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 bg-yellow-500 rounded-full w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center text-white font-bold shadow-lg text-xs sm:text-sm">
                      ✓
                    </div>
                  )}
                  <div className="text-4xl sm:text-5xl mb-2 sm:mb-3">🤔</div>
                  <div className="text-base sm:text-lg md:text-xl mb-1">Media</div>
                  <div className={`text-xs ${difficulty === 'media' ? 'text-yellow-100' : 'text-gray-500'}`}>
                    Equilibrado
                  </div>
                </button>
                <button
                  onClick={() => setDifficulty('dificil')}
                  className={`relative p-4 sm:p-6 rounded-xl sm:rounded-2xl font-bold transition-all transform active:scale-95 min-h-[120px] sm:min-h-[150px] ${
                    difficulty === 'dificil' 
                      ? 'bg-gradient-to-br from-red-500 to-pink-500 border-2 sm:border-4 border-red-300 text-white shadow-xl' 
                      : 'bg-slate-700 border-2 border-slate-600 text-gray-300 active:border-red-500/50'
                  }`}
                >
                  {difficulty === 'dificil' && (
                    <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 bg-red-500 rounded-full w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center text-white font-bold shadow-lg text-xs sm:text-sm">
                      ✓
                    </div>
                  )}
                  <div className="text-4xl sm:text-5xl mb-2 sm:mb-3">🔥</div>
                  <div className="text-base sm:text-lg md:text-xl mb-1">Difícil</div>
                  <div className={`text-xs ${difficulty === 'dificil' ? 'text-red-100' : 'text-gray-500'}`}>
                    Palabras complejas
                  </div>
                </button>
              </div>
            </div>
          )}

          <button 
            className="w-full py-4 sm:py-5 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 active:from-orange-600 active:via-red-600 active:to-pink-600 text-white rounded-xl text-lg sm:text-xl font-black transition-all active:scale-95 shadow-xl border-2 border-orange-400/50 min-h-[56px] sm:min-h-[64px]"
            onClick={handleStart}
          >
            🚀 COMENZAR JUEGO
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameConfig;

