import React, { useState } from 'react';
import useGameLogic from '../hooks/useGameLogic';
import PlayerNamesScreen from './PlayerNamesScreen';
import PlayerRevealScreen from './PlayerRevealScreen';
import StartPlayerScreen from './StartPlayerScreen';
import RoundInstructionsScreen from './RoundInstructionsScreen';
import PlayerWordScreen from './PlayerWordScreen';
import VotingScreen from './VotingScreen';
import ResultsScreen from './ResultsScreen';
import WinnerScreen from './WinnerScreen';

const GameScreen = ({ config, onBackToConfig }) => {
  const [screenPhase, setScreenPhase] = useState('names'); // 'names', 'reveal', 'startPlayer', 'instructions', 'wordInput', 'voting', 'results', 'finished'
  const [currentRevealPlayer, setCurrentRevealPlayer] = useState(0);
  const [startPlayer, setStartPlayer] = useState(null);
  const [currentVotingPlayer, setCurrentVotingPlayer] = useState(1);
  const [currentWordInputPlayer, setCurrentWordInputPlayer] = useState(0);
  const [submittedWords, setSubmittedWords] = useState({}); // { round-playerId: word }

  const {
    players,
    impostors,
    currentWord,
    currentRound,
    gamePhase,
    votes,
    scores,
    winner,
    isExtraRound,
    roundWords,
    submitVote,
    processVoting,
    continueToNextRound,
    goToVoting,
    addRoundWord,
    startNextRound,
    selectNewWord,
    initializeWithNames
  } = useGameLogic(config);

  const handleNamesSubmitted = (playerNames) => {
    initializeWithNames(playerNames);
    // Esperar un momento para que el hook inicialice los jugadores
    setTimeout(() => {
      setScreenPhase('reveal');
      setCurrentRevealPlayer(0);
    }, 100);
  };

  const handleRevealNext = () => {
    if (currentRevealPlayer < players.length - 1) {
      setCurrentRevealPlayer(prev => prev + 1);
    } else {
      // Todos han visto su palabra, elegir quién comienza
      const randomStartPlayer = players[Math.floor(Math.random() * players.length)];
      setStartPlayer(randomStartPlayer);
      setScreenPhase('startPlayer');
    }
  };

  const handleStartPlayerContinue = () => {
    // Inicializar la primera ronda cuando vamos a instrucciones
    if (currentRound === 0) {
      startNextRound();
    }
    setScreenPhase('instructions');
  };

  const handleInstructionsContinue = () => {
    // Comenzar la fase de entrada de palabras
    setScreenPhase('wordInput');
    setCurrentWordInputPlayer(0);
    // Limpiar palabras enviadas para la nueva ronda
    setSubmittedWords({});
  };

  const handleWordSubmitted = (playerId) => {
    // Solo marcamos que el jugador ya dijo su palabra (no guardamos la palabra escrita)
    const key = `${currentRound}-${playerId}`;
    setSubmittedWords(prev => {
      const updated = {
        ...prev,
        [key]: true // Solo marcamos que ya pasó su turno
      };
      
      // Verificar si todos han dicho su palabra después de actualizar
      const allSubmitted = players.every(p => {
        const pKey = `${currentRound}-${p.id}`;
        return updated[pKey] === true;
      });
      
      // Si todos han dicho su palabra, avanzar automáticamente
      if (allSubmitted) {
        setTimeout(() => {
          handleAllWordsSubmitted();
        }, 800);
      } else {
        // Avanzar al siguiente jugador
        setTimeout(() => {
          handleNextWordInputPlayer();
        }, 500);
      }
      
      return updated;
    });
  };

  const handleNextWordInputPlayer = () => {
    // Avanzar al siguiente jugador que no haya dicho su palabra
    // Buscar el siguiente jugador disponible
    let foundNext = false;
    for (let i = 1; i < players.length; i++) {
      const nextIndex = (currentWordInputPlayer + i) % players.length;
      const nextPlayer = players[nextIndex];
      const nextPlayerKey = `${currentRound}-${nextPlayer.id}`;
      
      if (submittedWords[nextPlayerKey] !== true) {
        setCurrentWordInputPlayer(nextIndex);
        foundNext = true;
        break;
      }
    }
    
    // Si no encontramos siguiente jugador, todos han dicho su palabra
    if (!foundNext) {
      handleAllWordsSubmitted();
    }
  };

  const handleAllWordsSubmitted = () => {
    // Limpiar palabras enviadas
    setSubmittedWords({});
    setCurrentWordInputPlayer(0);
    
    // Verificar si hay más rondas
    if (config.roundsBeforeVote === null) {
      // Rondas infinitas - continuar con más rondas
      startNextRound();
      // Usar setTimeout para asegurar que el hook actualizó la ronda
      setTimeout(() => {
        setScreenPhase('instructions');
      }, 100);
    } else if (currentRound < config.roundsBeforeVote) {
      // Hay más rondas - ir a la siguiente
      startNextRound();
      // Usar setTimeout para asegurar que el hook actualizó la ronda
      setTimeout(() => {
        setScreenPhase('instructions');
      }, 100);
    } else {
      // No hay más rondas - ir a votación
      goToVoting();
      setScreenPhase('voting');
      setCurrentVotingPlayer(1);
    }
  };

  const handleVote = (voterId, targetId) => {
    submitVote(voterId, targetId);
  };

  const handleNextVotingPlayer = () => {
    if (currentVotingPlayer < config.numPlayers) {
      setCurrentVotingPlayer(prev => prev + 1);
    }
  };

  const handleProcessVoting = () => {
    processVoting();
    // El hook manejará el cambio de fase - verificaremos en el render
  };

  // Efecto para manejar cambios en gamePhase después de processVoting
  React.useEffect(() => {
    if (screenPhase === 'voting' && gamePhase === 'extraRound') {
      // Ir a instrucciones para la ronda extra
      setScreenPhase('instructions');
      setCurrentWordInputPlayer(0);
      setSubmittedWords({});
    } else if (screenPhase === 'voting' && gamePhase === 'results') {
      setScreenPhase('results');
    } else if (screenPhase === 'voting' && gamePhase === 'finished') {
      setScreenPhase('finished');
    }
  }, [gamePhase, screenPhase]);

  const handleContinueAfterResults = () => {
    continueToNextRound();
    setScreenPhase('instructions');
    setCurrentVotingPlayer(1);
    setCurrentWordInputPlayer(0);
    setSubmittedWords({});
  };

  const handleNewGame = () => {
    window.location.reload();
  };

  // Pantalla de nombres
  if (screenPhase === 'names') {
    return (
      <PlayerNamesScreen
        numPlayers={config.numPlayers}
        onStartGame={handleNamesSubmitted}
      />
    );
  }

  // Pantalla de revelación de palabras
  if (screenPhase === 'reveal') {
    // Esperar a que los jugadores estén inicializados
    if (players.length === 0) {
      return (
        <div className="w-full max-w-2xl p-4 sm:p-5">
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-orange-500/30">
            <div className="text-center">
              <div className="text-6xl mb-4 animate-spin">🎮</div>
              <h2 className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 bg-clip-text text-transparent">
                Preparando jugadores...
              </h2>
            </div>
          </div>
        </div>
      );
    }
    
    const player = players[currentRevealPlayer];
    if (!player) {
      // Si no hay jugador en este índice, significa que ya terminamos
      const randomStartPlayer = players[Math.floor(Math.random() * players.length)];
      setStartPlayer(randomStartPlayer);
      setScreenPhase('startPlayer');
      return null;
    }
    
    const isImpostor = impostors.includes(player.id);
    
    return (
      <PlayerRevealScreen
        key={`player-${player.id}-reveal-${currentRevealPlayer}`}
        player={player}
        currentWord={currentWord}
        isImpostor={isImpostor}
        onNext={handleRevealNext}
        playerNumber={currentRevealPlayer + 1}
        totalPlayers={players.length}
        customWords={config.customWords || []}
      />
    );
  }

  // Pantalla de quién comienza
  if (screenPhase === 'startPlayer' && startPlayer) {
    return (
      <StartPlayerScreen
        startPlayer={startPlayer}
        onContinue={handleStartPlayerContinue}
      />
    );
  }

  // Pantalla de instrucciones
  if (screenPhase === 'instructions' && startPlayer) {
    return (
      <RoundInstructionsScreen
        startPlayer={startPlayer}
        currentRound={currentRound}
        totalRounds={config.roundsBeforeVote}
        onContinue={handleInstructionsContinue}
      />
    );
  }

  // Pantalla de entrada de palabras
  if (screenPhase === 'wordInput' && players.length > 0) {
    const currentPlayer = players[currentWordInputPlayer];
    if (!currentPlayer) {
      return null;
    }

    const isImpostor = impostors.includes(currentPlayer.id);
    const wordKey = `${currentRound}-${currentPlayer.id}`;
    const hasSubmitted = submittedWords[wordKey] === true;

    // Si el jugador ya dijo su palabra, mostrar progreso y pasar automáticamente
    if (hasSubmitted) {
      // Esto no debería mostrarse ya que avanzamos automáticamente, pero por si acaso
      return null;
    }

    // Mostrar pantalla de turno de palabra
    return (
      <PlayerWordScreen
        key={`word-input-${currentPlayer.id}-round-${currentRound}`}
        player={currentPlayer}
        currentWord={currentWord}
        isImpostor={isImpostor}
        onWordSubmitted={handleWordSubmitted}
        roundNumber={currentRound}
        playerIndex={currentWordInputPlayer}
        totalPlayers={players.length}
        customWords={config.customWords || []}
      />
    );
  }

  // Pantalla de ganador
  if ((screenPhase === 'finished' || gamePhase === 'finished') && winner) {
    return (
      <WinnerScreen
        winner={winner}
        players={players}
        scores={scores}
        impostors={impostors}
        onNewGame={handleNewGame}
        onBackToConfig={onBackToConfig}
      />
    );
  }

  // Pantalla de resultados
  if ((screenPhase === 'results' || gamePhase === 'results')) {
    return (
      <ResultsScreen
        players={players}
        votes={votes}
        impostors={impostors}
        scores={scores}
        onContinue={handleContinueAfterResults}
        config={config}
        publicVote={config.publicVote}
      />
    );
  }

  // Pantalla de votación
  if (screenPhase === 'voting' || gamePhase === 'voting') {
    const allVoted = players.every(p => votes[p.id] !== undefined);
    const currentPlayer = players.find(p => p.id === currentVotingPlayer);
    
    if (!currentPlayer) {
      return null;
    }

    return (
      <div>
        <VotingScreen
          players={players}
          votes={votes}
          onVote={handleVote}
          publicVote={config.publicVote}
          currentPlayerId={currentVotingPlayer}
          config={config}
        />
        {!allVoted && (
          <div className="w-full max-w-4xl p-4 sm:p-5 mx-auto mt-4">
            <div className="bg-white rounded-xl p-4 shadow-lg">
              <p className="text-center text-gray-600 text-sm mb-3">
                Pasa el dispositivo al siguiente jugador
              </p>
              <button
                onClick={handleNextVotingPlayer}
                className="w-full py-3 bg-gradient-to-r from-purple-500 to-indigo-600 active:from-purple-600 active:to-indigo-700 text-white rounded-xl font-bold transition-all active:scale-95 min-h-[48px]"
              >
                Siguiente Jugador ({currentVotingPlayer < config.numPlayers ? currentVotingPlayer + 1 : 'Finalizar'})
              </button>
            </div>
          </div>
        )}
        {allVoted && (
          <div className="w-full max-w-4xl p-4 sm:p-5 mx-auto mt-4">
            <button
              onClick={handleProcessVoting}
              className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-500 active:from-green-600 active:to-emerald-600 text-white rounded-xl text-lg font-black transition-all active:scale-95 shadow-xl min-h-[56px]"
            >
              Procesar Votación
            </button>
          </div>
        )}
      </div>
    );
  }

  return null;
};

export default GameScreen;



