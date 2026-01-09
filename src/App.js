import React, { useState } from 'react';
import GameConfig from './components/GameConfig';
import GameScreen from './components/GameScreen';
import RulesModal from './components/RulesModal';

function App() {
  const [gameConfig, setGameConfig] = useState(null);
  const [showRules, setShowRules] = useState(false);

  const handleStartGame = (config) => {
    setGameConfig(config);
  };

  const handleBackToConfig = () => {
    setGameConfig(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-purple-500 to-purple-600 flex justify-center items-center p-2 sm:p-5">
      {!gameConfig ? (
        <GameConfig 
          onStartGame={handleStartGame}
          onShowRules={() => setShowRules(true)}
        />
      ) : (
        <GameScreen 
          config={gameConfig}
          onBackToConfig={handleBackToConfig}
        />
      )}
      {showRules && (
        <RulesModal onClose={() => setShowRules(false)} />
      )}
    </div>
  );
}

export default App;

