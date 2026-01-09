import { useState, useEffect } from 'react';
import { getWordsByCategories, getRandomWord, getHintForWord } from '../data/categories';

const useGameLogic = (config) => {
  // Estado del juego
  const [players, setPlayers] = useState([]);
  const [impostors, setImpostors] = useState([]);
  const [currentWord, setCurrentWord] = useState(null);
  const [currentRound, setCurrentRound] = useState(0);
  const [gamePhase, setGamePhase] = useState('setup'); // 'setup', 'rounds', 'voting', 'results', 'extraRound', 'finished'
  const [votes, setVotes] = useState({});
  const [scores, setScores] = useState({});
  const [winner, setWinner] = useState(null);
  const [isExtraRound, setIsExtraRound] = useState(false);
  const [roundWords, setRoundWords] = useState({}); // Palabras dichas por cada jugador en cada ronda

  const initializeWithNames = (playerNames) => {
    if (config) {
      initializeGame(playerNames);
    }
  };

  const initializeGame = (playerNames = null) => {
    // Crear jugadores con nombres personalizados o por defecto
    const names = playerNames || Array.from({ length: config.numPlayers }, (_, i) => `Jugador ${i + 1}`);
    const newPlayers = Array.from({ length: config.numPlayers }, (_, i) => ({
      id: i + 1,
      name: names[i] && names[i].trim() ? names[i].trim() : `Jugador ${i + 1}`,
      isImpostor: false,
      score: 0
    }));

    // Asignar impostores según el modo
    let impostorIds = [];
    
    if (config.gameMode === 'classic') {
      // Modo clásico: 1 impostor
      const randomId = Math.floor(Math.random() * config.numPlayers) + 1;
      impostorIds = [randomId];
    } else if (config.gameMode === 'special') {
      if (config.specialModeType === 'random') {
        // Aleatorio: puede ser 0, 1, 2 o todos
        const random = Math.random();
        if (random < 0.25) {
          // 0 impostores
          impostorIds = [];
        } else if (random < 0.5) {
          // 1 impostor
          const randomId = Math.floor(Math.random() * config.numPlayers) + 1;
          impostorIds = [randomId];
        } else if (random < 0.75) {
          // 2 impostores (solo si hay 4+ jugadores)
          if (config.numPlayers >= 4) {
            const ids = [];
            while (ids.length < 2) {
              const id = Math.floor(Math.random() * config.numPlayers) + 1;
              if (!ids.includes(id)) ids.push(id);
            }
            impostorIds = ids;
          } else {
            const randomId = Math.floor(Math.random() * config.numPlayers) + 1;
            impostorIds = [randomId];
          }
        } else {
          // Todos impostores
          impostorIds = newPlayers.map(p => p.id);
        }
      } else {
        // Host elige
        if (config.numImpostors === 0) {
          impostorIds = [];
        } else if (config.numImpostors === 1) {
          const randomId = Math.floor(Math.random() * config.numPlayers) + 1;
          impostorIds = [randomId];
        } else if (config.numImpostors === 2) {
          const ids = [];
          while (ids.length < 2) {
            const id = Math.floor(Math.random() * config.numPlayers) + 1;
            if (!ids.includes(id)) ids.push(id);
          }
          impostorIds = ids;
        } else if (config.numImpostors === 'all') {
          impostorIds = newPlayers.map(p => p.id);
        }
      }
    }

    // Marcar impostores
    const updatedPlayers = newPlayers.map(player => ({
      ...player,
      isImpostor: impostorIds.includes(player.id)
    }));

    setPlayers(updatedPlayers);
    setImpostors(impostorIds);
    setScores(updatedPlayers.reduce((acc, p) => ({ ...acc, [p.id]: 0 }), {}));
    
    // Seleccionar palabra inicial
    selectNewWord();
    
    // No cambiar a 'rounds' todavía - esperar a que se revelen todas las palabras
    // setGamePhase('rounds');
    // setCurrentRound(1);
  };

  const selectNewWord = () => {
    const allWords = getWordsByCategories(
      config.selectedCategories,
      config.difficulty,
      config.customWords
    );
    
    if (allWords.length === 0) {
      alert('No hay palabras disponibles. Por favor selecciona categorías o agrega palabras personalizadas.');
      return null;
    }

    const word = getRandomWord(allWords);
    setCurrentWord(word);
    return word;
  };

  const startNextRound = () => {
    if (config.roundsBeforeVote === null) {
      // Rondas infinitas - solo cambiar palabra
      selectNewWord();
      setRoundWords({});
      return;
    }

    if (currentRound < config.roundsBeforeVote) {
      setCurrentRound(prev => prev + 1);
      selectNewWord();
      setRoundWords({});
    } else {
      // Terminar rondas y pasar a votación
      setGamePhase('voting');
      setVotes({});
    }
  };

  const goToVoting = () => {
    setGamePhase('voting');
    setVotes({});
  };

  const addRoundWord = (playerId, word) => {
    setRoundWords(prev => ({
      ...prev,
      [`${currentRound}-${playerId}`]: word
    }));
  };

  const submitVote = (voterId, targetId) => {
    if (voterId === targetId) {
      alert('No puedes votar por ti mismo');
      return;
    }

    setVotes(prev => ({
      ...prev,
      [voterId]: targetId
    }));
  };

  const processVoting = () => {
    const allVoted = players.every(p => votes[p.id] !== undefined);
    if (!allVoted) {
      alert('Todos los jugadores deben votar');
      return;
    }

    // Contar votos
    const voteCounts = {};
    players.forEach(player => {
      const targetId = votes[player.id];
      voteCounts[targetId] = (voteCounts[targetId] || 0) + 1;
    });

    // Encontrar el más votado
    const maxVotes = Math.max(...Object.values(voteCounts));
    const mostVoted = Object.keys(voteCounts).filter(
      id => voteCounts[id] === maxVotes
    ).map(id => parseInt(id));

    // Verificar si hay mayoría
    const totalVotes = players.length;
    const majority = Math.floor(totalVotes / 2) + 1;

    let newScores = { ...scores };
    let gameEnded = false;

    if (mostVoted.length === 1 && maxVotes >= majority) {
      // Hay consenso (mayoría clara)
      const accusedId = mostVoted[0];
      const isImpostor = impostors.includes(accusedId);

      if (isImpostor) {
        // Consenso CORRECTO
        players.forEach(player => {
          if (votes[player.id] === accusedId && !player.isImpostor) {
            newScores[player.id] = (newScores[player.id] || 0) + 1;
          }
        });
        // Impostor: 0 puntos (ya está en 0)
      } else {
        // Consenso INCORRECTO (1ra ronda)
        if (!isExtraRound) {
          impostors.forEach(impId => {
            newScores[impId] = (newScores[impId] || 0) + 3;
          });
          gameEnded = true;
        } else {
          // Segunda votación - acusaron a otro incorrecto
          impostors.forEach(impId => {
            newScores[impId] = (newScores[impId] || 0) + 1;
          });
        }
      }
    } else {
      // SIN Consenso
      if (!isExtraRound && config.extraRound) {
        // Primera ronda sin consenso - ronda extra
        impostors.forEach(impId => {
          newScores[impId] = (newScores[impId] || 0) + 1;
        });
        setIsExtraRound(true);
        setGamePhase('extraRound');
        setCurrentRound(config.roundsBeforeVote + 1);
        selectNewWord();
        setRoundWords({});
        setVotes({});
        setScores(newScores);
        return;
      } else {
        // Segunda votación sin consenso o no hay ronda extra
        if (isExtraRound) {
          // Segunda votación - no lo descubrieron
          impostors.forEach(impId => {
            newScores[impId] = (newScores[impId] || 0) + 1;
          });
        } else {
          // Primera ronda sin consenso pero no hay ronda extra
          impostors.forEach(impId => {
            newScores[impId] = (newScores[impId] || 0) + 1;
          });
        }
      }
    }

    setScores(newScores);

    // Verificar si hay ganador
    const updatedPlayers = players.map(p => ({
      ...p,
      score: newScores[p.id] || 0
    }));

    const winner = updatedPlayers.find(p => p.score >= config.pointsToWin);
    if (winner) {
      setWinner(winner);
      setGamePhase('finished');
      return;
    }

    if (gameEnded) {
      setGamePhase('finished');
      return;
    }

    // Continuar con siguiente ronda
    if (isExtraRound) {
      // Ya se jugó la ronda extra, reiniciar
      setIsExtraRound(false);
      setGamePhase('rounds');
      setCurrentRound(1);
      selectNewWord();
      setRoundWords({});
      setVotes({});
    } else {
      setGamePhase('results');
    }
  };

  const continueToNextRound = () => {
    setGamePhase('rounds');
    setCurrentRound(1);
    selectNewWord();
    setRoundWords({});
    setVotes({});
  };

  return {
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
    startNextRound,
    addRoundWord,
    submitVote,
    processVoting,
    continueToNextRound,
    selectNewWord,
    goToVoting,
    initializeWithNames
  };
};

export default useGameLogic;

